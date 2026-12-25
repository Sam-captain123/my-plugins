import { processSourceTruncated } from "./processCaptureCoverage.js";
/** Map declared trace sources to process-comparison dimensions. */
export const dimensionsForTraceSources = (sources) => {
    const dimensions = new Set();
    for (const source of sources) {
        if (source.startsWith("terminal_"))
            dimensions.add("terminal");
        else if (source === "interaction")
            dimensions.add("interaction");
        else if (source === "lifecycle")
            dimensions.add("exit");
        else if (source === "filesystem")
            dimensions.add("filesystem");
        else if (source === "process")
            dimensions.add("process");
    }
    return dimensions;
};
/** Whether a trace specification covers every observed source in a dimension. */
export const traceCoversObservedDimension = (dimension, sources, left, right) => {
    switch (dimension) {
        case "terminal": {
            const covers = (source, leftValues, rightValues) => !(leftValues.length > 0 ||
                rightValues.length > 0 ||
                processSourceTruncated(left, source) ||
                processSourceTruncated(right, source)) || sources.has(source);
            return (covers("terminal_raw", left.frames, right.frames) &&
                covers("terminal_rendered", left.rendered_frames, right.rendered_frames));
        }
        case "exit":
            return sources.has("lifecycle");
        case "interaction":
        case "filesystem":
        case "process":
            return sources.has(dimension);
    }
};
