/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { TagMode } from "../tag/TagMode";
import { ComponentEvent } from "./ComponentEvent";

/**
 * Interface for component tag mode events.
 */
export interface ComponentTagModeEvent extends ComponentEvent {
    /**
     * Value indicating the current tag mode of the component.
     */
    mode: TagMode;

    type: "tagmode";
}
