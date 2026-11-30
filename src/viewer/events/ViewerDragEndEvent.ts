/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { LngLat } from "../../api/interfaces/LngLat";
import { ViewerEvent } from "./ViewerEvent";

/**
 * Interface for drag end viewer events.
 *
 * @example
 * ```js
 * // Set up an event listener on the viewer.
 * viewer.on('dragened', function(e) {
 *   console.log(e.originalEvent);
 * });
 * ```
 */
export interface ViewerDragEndEvent extends ViewerEvent {
    /**
     * The original event that triggered the viewer event.
     */
    originalEvent: MouseEvent | FocusEvent;

    /**
     * The event type.
     */
    type: "dragend";
}
