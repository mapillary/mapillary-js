/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ViewerEvent } from "./ViewerEvent";

/**
 * Interface for viewer reset events.
 *
 * @description Fired immediately after all resources
 * have been cleared.
 *
 * @example
 * ```js
 * // Set up an event listener on the viewer.
 * viewer.on('reset', function(e) {
 *   console.log('A reset event has occured');
 * });
 * ```
 */
export interface ViewerResetEvent extends ViewerEvent {
    type: "reset";
}
