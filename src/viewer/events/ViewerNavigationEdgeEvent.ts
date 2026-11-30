/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { NavigationEdgeStatus }
    from "../../graph/interfaces/NavigationEdgeStatus";
import { ViewerEvent } from "./ViewerEvent";

/**
 * Interface for navigation edge viewer events.
 */
export interface ViewerNavigationEdgeEvent extends ViewerEvent {
    /**
     * The viewer's current navigation edge status.
     */
    status: NavigationEdgeStatus;

    type:
    | "sequenceedges"
    | "spatialedges";
}
