/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Tag } from "../tag/Tag";
import { TagOperation } from "../TagOperation";

export type InteractionCursor = "crosshair" | "move" | "nesw-resize" | "nwse-resize";

export interface TagInteraction {
    cursor?: InteractionCursor;
    offsetX: number;
    offsetY: number;
    operation: TagOperation;
    tag: Tag;
    vertexIndex?: number;
}
