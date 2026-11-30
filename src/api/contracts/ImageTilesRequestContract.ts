/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Contract describing image tile requests.
 */
export interface ImageTilesRequestContract {
    /**
     * ID of the tile's image.
     */
    imageId: string;

    /**
     * Tile level.
     */
    z: number;
}
