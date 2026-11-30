/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Tag } from "../Tag";
import { TagEventType } from "./TagEventType";

/**
 * Interface for tag state events.
 *
 * @example
 * ```js
 * var tag = new OutlineTag({ // tag options });
 * // Set an event listener
 * tag.on('tag', function() {
 *   console.log("A tag event has occurred.");
 * });
 * ```
 */
export interface TagStateEvent {
    /**
     * The component object that fired the event.
     */
    target: Tag;

    /**
     * The event type.
     */
    type: TagEventType;
}
