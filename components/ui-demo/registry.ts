import type { ComponentType } from "react";

import * as actions from "./examples/actions";
import * as feedback from "./examples/feedback";
import * as forms from "./examples/forms";
import * as layout from "./examples/layout";
import * as overlays from "./examples/overlays";

/** every live example by the name of its function; the page data refers to them by that name */
export const demos: Record<string, ComponentType> = { ...actions, ...forms, ...overlays, ...layout, ...feedback };
