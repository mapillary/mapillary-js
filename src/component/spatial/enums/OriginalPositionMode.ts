/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export enum OriginalPositionMode {
    /**
     * Original positions are hidden.
     */
    Hidden,

    /**
     * Visualize original positions with altitude change.
     */
    Altitude,

    /**
     * Visualize original positions without altitude change,
     * i.e. as flat lines from the camera origin.
     */
    Flat,
}
