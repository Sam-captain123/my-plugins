/** The exact slash-delimited parent spelling of a path. */
export const parentPath = (path) => path.slice(0, Math.max(0, path.lastIndexOf("/")));
