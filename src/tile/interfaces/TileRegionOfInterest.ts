/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { TileBoundingBox } from "./TileBoundingBox";

/**
 * Interface that describes a region of interest.
 *
 * @interface TileRegionOfInterest
 */
export interface TileRegionOfInterest {
    /**
     * The bounding box for the region of interest in basic coordinates.
     */
    bbox: TileBoundingBox;

    /**
     * Width of the footprint of a canvas pixel in basic coordinates.
     */
    pixelWidth: number;

    /**
     * Height of the footprint of a canvas pixel in basic coordinates.
     */
    pixelHeight: number;
}
