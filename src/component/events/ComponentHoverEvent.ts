/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ComponentEvent } from "./ComponentEvent";

/**
 * Interface for component hover events.
 */
export interface ComponentHoverEvent extends ComponentEvent {
    /**
     * The image id corresponding to the element or object that
     * is being hovered. When the mouse leaves the element or
     * object the id will be null.
     */
    id: string;

    type: "hover";
}
