/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Interface that describes a bounding box.
 *
 * @interface TileBoundingBox
 */
export interface TileBoundingBox {
    /**
     * The minimum x value.
     */
    minX: number;

    /**
     * The minimum y value.
     */
    minY: number;

    /**
     * The maximum x value.
     */
    maxX: number;

    /**
     * The maximum y value.
     */
    maxY: number;
}
