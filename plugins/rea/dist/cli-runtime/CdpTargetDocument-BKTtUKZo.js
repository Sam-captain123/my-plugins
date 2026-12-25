import { __esmMin } from "./rolldown-runtime-CMYIdR5l.js";
import { BrowserObservationError, init_browserObservationError } from "./cliOutput-BEhRRYpR.js";
import { init_browserObservation, sanitizeBrowserUrl } from "./browserObservation-p9g0eDoR.js";
import { cdpFrameEvent, classifyCdpFrameUrl, delayWithCancellation, fileScopeKey, fileUrlScopeKey, init_CdpCaptureDocuments, init_CdpCaptureValues, init_CdpDiscoveryTargets, init_CdpEvents, init_CdpFileScope, init_CdpFrameIdentity, init_CdpFrameTree, observedFrameUrl, selectCdpDiscoveryTarget, selectCdpFrameIdentity } from "./CdpEndpoint-f85mp_S4.js";
import { CdpDocumentTracker, cdpRootDocument, compareCdpDocuments, init_CdpTargetSession } from "./CdpTargetSession-CB9veUTW.js";

// dist/browser/CdpAuthorizedTarget.js
var authorizeCdpTarget;
function init_CdpAuthorizedTarget() {
	return (init_CdpAuthorizedTarget = __esmMin((() => {
		init_CdpDiscoveryTargets();
		init_browserObservation();
		init_CdpFileScope();
		init_browserObservationError();
		authorizeCdpTarget = (discovery, input, operation) => {
			const target = selectCdpDiscoveryTarget(discovery.targets, input.target_id, operation, discovery.ambiguousTargetIds);
			if (target === undefined) throw new BrowserObservationError(operation, "target_not_found", {
				detail: `Target ${input.target_id} was not found at the selected endpoint.`,
				remediationAction: "Refresh target discovery for that endpoint and retry with a returned target ID."
			});
			const origin = sanitizeBrowserUrl(target.url).origin;
			const fileKeys = (input.allowed_file_paths ?? []).map(fileScopeKey);
			const fileKey = origin === null ? fileUrlScopeKey(target.url) : undefined;
			const allowedFile = fileKey !== undefined && fileKeys.includes(fileKey);
			if (target.type !== "page" || origin === null && !allowedFile || origin !== null && input.allowed_origins.length > 0 && !input.allowed_origins.includes(origin)) throw new BrowserObservationError(operation, "target_not_allowed", { detail: fileKeys.length > 0 ? `Target ${input.target_id} must be an HTTP(S) page in the selected origin scope or a file: page at an allowed path.` : `Target ${input.target_id} must be an HTTP(S) page in the selected origin scope.` });
			const origins = input.allowed_origins.length > 0 ? input.allowed_origins : origin === null ? [] : [origin];
			return {
				target,
				allowedOrigins: new Set([...origins, ...fileKeys])
			};
		};
	})))();
}

// dist/browser/CdpOriginScopeError.js
var cdpOriginScopeRefusal;
function init_CdpOriginScopeError() {
	return (init_CdpOriginScopeError = __esmMin((() => {
		init_browserObservationError();
		cdpOriginScopeRefusal = (operation, options) => new BrowserObservationError(operation, "target_not_allowed", {
			...options,
			detail: options?.detail ?? "The current document is outside the permitted HTTP(S) origin scope.",
			remediationAction: "Select a document within allowed_origins, or explicitly adjust allowed_origins if that document is intended, then retry."
		});
	})))();
}

// dist/browser/CdpAuthorizedMainFrame.js
var authorizedMainFrame;
function init_CdpAuthorizedMainFrame() {
	return (init_CdpAuthorizedMainFrame = __esmMin((() => {
		init_browserObservationError();
		init_CdpOriginScopeError();
		init_CdpCaptureDocuments();
		init_CdpCaptureValues();
		authorizedMainFrame = async ({ connection, sessionId, signal, allowedOrigins, operation, initial, document }) => {
			for (let attempt = 0; attempt < 80; attempt += 1) {
				const tree = attempt === 0 && initial !== undefined ? initial : await connection.send("Page.getFrameTree", {}, sessionId, signal);
				if (document !== undefined) {
					document.observeTree(tree);
					if (document.changed) throw new BrowserObservationError(operation, "target_changed");
				}
				const observed = tree.root.url;
				const facts = classifyCdpFrameUrl(observed, allowedOrigins);
				if (facts.scope === "outside_policy") throw cdpOriginScopeRefusal(operation);
				if (facts.scope === "approved" && observed.kind === "invalid_fragment") throw new BrowserObservationError(operation, "protocol_error");
				if (facts.url !== undefined) return tree;
				await delayWithCancellation(25, operation, signal);
			}
			throw new BrowserObservationError(operation, "target_not_allowed");
		};
	})))();
}

// dist/browser/CdpTargetEvents.js
var targetEventMatches, onCdpTargetEvent;
function init_CdpTargetEvents() {
	return (init_CdpTargetEvents = __esmMin((() => {
		targetEventMatches = (event, sessionId) => {
			if (event.registered?.method !== "Target.detachedFromTarget") return event.sessionId === sessionId;
			return sessionId !== undefined && event.registered.payload.sessionId === sessionId;
		};
		onCdpTargetEvent = (connection, sessionId, listener) => connection.onEvent((event) => {
			if (targetEventMatches(event, sessionId)) listener(event);
		});
	})))();
}

// dist/browser/CdpTargetDocument.js
var CdpTargetDocument;
function init_CdpTargetDocument() {
	return (init_CdpTargetDocument = __esmMin((() => {
		init_CdpFrameIdentity();
		init_CdpTargetEvents();
		init_CdpTargetSession();
		init_CdpEvents();
		init_CdpFrameTree();
		CdpTargetDocument = class CdpTargetDocument {
			#tracker;
			#listeners = new Set();
			/**
			* Each live subframe's document since it was first seen, by frame and
			* loader only: subframe consumers need a proven change or an unknown
			* loader, never the URL, so a long `data:` URL is not retained. Entries
			* leave with `Page.frameDetached` and are replaced on a proven change.
			*/
			#frames = new Map();
			#frameListeners = new Set();
			#rootFrameBefore = new WeakMap();
			#unidentified = false;
			#unsubscribe;
			constructor(selected) {
				this.#tracker = new CdpDocumentTracker(selected);
			}
			/** Follow the target session's events until `close`. */
			static watch(session, selected) {
				const document = new CdpTargetDocument(selected);
				document.#unsubscribe = onCdpTargetEvent(session.connection, session.sessionId, (event) => document.ingest(event));
				return document;
			}
			/** The document selected for this operation; the evidence subject. */
			get selected() {
				return this.#tracker.selected;
			}
			get current() {
				return this.#tracker.current;
			}
			/** Another root frame or loader was proven since selection. Sticky. */
			get changed() {
				return this.#tracker.changed;
			}
			/** Some observation lacked the loader needed to prove the document. Sticky. */
			get unknown() {
				return this.#tracker.unknown;
			}
			/** A root navigation event could not be identified. Sticky. */
			get unidentified() {
				return this.#unidentified;
			}
			/**
			* The root frame in effect when `event` arrived, before it was applied, so
			* a consumer replaying buffered events scopes each one as it was received.
			*/
			rootFrameBefore(event) {
				return this.#rootFrameBefore.get(event) ?? this.#tracker.current.frameId;
			}
			/**
			* Observe a frame-tree reply; undefined when it cannot identify its root.
			* Subframes not seen before start their document here; a reply never
			* replaces a subframe document that navigation events are following.
			*/
			observeTree(tree) {
				for (const node of tree.frames) {
					const { frameId, identityIssue, parentRelation, parentIssue, loaderId } = node.facts;
					if (node === tree.root || frameId === null || identityIssue !== null || parentIssue !== null || parentRelation !== "child" || this.#frames.has(frameId)) continue;
					this.#frames.set(frameId, new CdpDocumentTracker({
						frameId,
						loaderId: node.facts.loaderIssue === null ? loaderId : undefined
					}));
				}
				const document = cdpRootDocument(tree);
				return document === undefined ? undefined : this.observe(document);
			}
			/**
			* Compare a reply's document with the selected one directly. A loader
			* learned from an event since selection does not prove continuity with a
			* selection that had none.
			*/
			compareSelected(document) {
				return compareCdpDocuments(this.#tracker.selected, document);
			}
			/**
			* Whether a committed navigation of subframe `frameId` could not be
			* compared with its earlier document (no loader), so what it registered
			* earlier may belong to that document. Cleared only by a proven change.
			*/
			frameDocumentUnknown(frameId) {
				return this.#frames.get(frameId)?.unknown ?? false;
			}
			/** Receive each subframe whose committed document was proven to change. */
			onFrameDocumentChanged(listener) {
				this.#frameListeners.add(listener);
				return () => this.#frameListeners.delete(listener);
			}
			/** Observe a root document a consumer already identified from a reply. */
			observe(document) {
				return this.#tracker.observe(document);
			}
			/** Receive each root navigation after the tracker has applied it. */
			onNavigation(listener) {
				this.#listeners.add(listener);
				return () => this.#listeners.delete(listener);
			}
			/** Apply one target event; `watch` routes the session's events here. */
			ingest(event) {
				const current = this.#tracker.current;
				this.#rootFrameBefore.set(event, current.frameId);
				const frame = cdpFrameEvent(event);
				if (frame === undefined) return;
				const { facts } = frame;
				if (facts.kind === "detached") {
					if (facts.identityIssue === null && facts.frameId !== null) this.#frames.delete(facts.frameId);
					return;
				}
				if (facts.kind !== "navigated" && facts.kind !== "within_document") return;
				const identity = selectCdpFrameIdentity(facts, current.frameId);
				if (identity.identityIssue !== null || identity.parentIssue !== null) {
					const unreadableChild = identity.selection === "unknown" && identity.parentRelation === "child" && identity.identityIssue !== null;
					this.#notify({
						kind: unreadableChild ? "unreadable_child" : "unidentified",
						frame
					});
					return;
				}
				if (identity.frameId === null) {
					if (identity.parentRelation !== "child") this.#notify({
						kind: "unidentified",
						frame
					});
					return;
				}
				if (identity.selection === "other" && !identity.isRootReplacement) {
					if (facts.kind === "navigated") this.#observeFrame({
						frameId: identity.frameId,
						loaderId: facts.loaderIssue === null ? facts.loaderId : undefined
					});
					else if (!this.#frames.has(identity.frameId)) this.#frames.set(identity.frameId, new CdpDocumentTracker({ frameId: identity.frameId }));
					return;
				}
				const url = observedFrameUrl(frame.url);
				if (facts.loaderIssue !== null) {
					const comparison = this.#tracker.observe({
						frameId: identity.frameId,
						url
					});
					this.#notify(comparison === "changed" ? {
						kind: "navigated",
						frame,
						frameId: identity.frameId,
						comparison
					} : {
						kind: "unidentified",
						frame
					});
					return;
				}
				const comparison = this.#tracker.observe(facts.kind === "navigated" ? {
					frameId: identity.frameId,
					loaderId: facts.loaderId,
					url
				} : {
					...current,
					url
				});
				this.#notify({
					kind: facts.kind,
					frame,
					frameId: identity.frameId,
					comparison
				});
			}
			/** Stop following the session. Safe to repeat. */
			close() {
				this.#unsubscribe?.();
				this.#unsubscribe = undefined;
				this.#listeners.clear();
				this.#frameListeners.clear();
			}
			#observeFrame(observed) {
				const tracker = this.#frames.get(observed.frameId);
				if (tracker === undefined) {
					this.#frames.set(observed.frameId, new CdpDocumentTracker(observed));
					return;
				}
				if (tracker.observe(observed) !== "changed") return;
				this.#frames.set(observed.frameId, new CdpDocumentTracker(observed));
				for (const listener of this.#frameListeners) listener(observed.frameId);
			}
			#notify(navigation) {
				if (navigation.kind === "unidentified") this.#unidentified = true;
				for (const listener of this.#listeners) listener(navigation);
			}
		};
	})))();
}

export { CdpTargetDocument, authorizeCdpTarget, authorizedMainFrame, cdpOriginScopeRefusal, init_CdpAuthorizedMainFrame, init_CdpAuthorizedTarget, init_CdpOriginScopeError, init_CdpTargetDocument, init_CdpTargetEvents, onCdpTargetEvent };