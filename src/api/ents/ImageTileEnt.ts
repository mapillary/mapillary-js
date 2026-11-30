/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Ent representing image tile properties.
 */
export interface ImageTileEnt {
    /**
     * URL for fetching image tile pixel data.
     */
    url: string,

    /**
     * X tile coordinate.
     */
    x: number,

    /**
     * Y tile coordinate.
     */
    y: number,

    /**
     * Tile level.
     */
    z: number,
}
