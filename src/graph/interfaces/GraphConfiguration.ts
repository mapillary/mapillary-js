/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Interface for graph configuration.
 *
 * @interface GraphConfiguration
 */
export interface GraphConfiguration {
    /**
     * The maximum number of cached sequences left
     * after uncache.
     */
    maxSequences: number;

    /**
     * The maximum number of unused cached images left
     * after uncache.
     */
    maxUnusedImages: number;

    /**
     * The maximum number of unused pre-stored cached images left
     * after uncache.
     */
    maxUnusedPreStoredImages: number;

    /**
     * The maximum number of unused cached tiles left
     * after uncache.
     */
    maxUnusedTiles: number;
}
