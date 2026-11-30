/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { IDEnt } from "./IDEnt";

/**
 * Ent representing image creator properties.
 */
export interface CreatorEnt extends IDEnt {
    /**
     * The username of the creator.
     */
    username: string;
}
