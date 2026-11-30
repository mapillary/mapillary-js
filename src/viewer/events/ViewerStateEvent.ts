/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ViewerEvent } from "./ViewerEvent";

/**
 * Interface for viewer state events.
 *
 * @example
 * ```js
 * // The `fov` event is an example of a `ViewerStateEvent`.
 * // Set up an event listener on the viewer.
 * viewer.on('fov', function(e) {
 *   console.log('A fov event has occured');
 * });
 * ```
 */
export interface ViewerStateEvent extends ViewerEvent {
    /**
     * The event type.
     */
    type:
    | "dataprovider"
    | "fov"
    | "moveend"
    | "movestart"
    | "position"
    | "pov"
    | "remove";
}
