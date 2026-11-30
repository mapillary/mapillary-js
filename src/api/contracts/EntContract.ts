/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Contract describing ent results.
 */
export interface EntContract<T> {
    /**
     * Ent node.
     */
    node: T;

    /**
     * Ent node id.
     */
    node_id: string;
}
