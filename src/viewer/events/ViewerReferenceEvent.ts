/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { LngLatAlt } from "../../external/api";
import { ViewerEvent } from "./ViewerEvent";

/**
 * Interface for viewer reference events.
 */
export interface ViewerReferenceEvent extends ViewerEvent {
    /**
     * The viewer's current reference.
     */
    reference: LngLatAlt;

    type: "reference";
}
