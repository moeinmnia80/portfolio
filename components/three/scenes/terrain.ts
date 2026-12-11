import { field } from "./field";
import { TERRAIN } from "./shaders";

/** topographic contour map: orange rings around a peak, the pointer raises its own hill (see shaders.ts) */
export const terrain = field(TERRAIN);
