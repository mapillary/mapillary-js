/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * @interface CircleMarkerOptions
 *
 * Interface that represents the options for configuring a `CircleMarker`.
 */
export interface CircleMarkerOptions {
    /**
     * The color of the marker.
     *
     * @default "#fff"
     */
    color?: number | string;

    /**
     * The opacity of the marker.
     *
     * @default 0.4
     */
    opacity?: number;

    /**
     * The radius of the circle in meters.
     *
     * @default 1
     */
    radius?: number;
}
