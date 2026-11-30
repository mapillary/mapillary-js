/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Interface for the options that define the behavior and
 * appearance of the extreme point create tag.
 *
 * @interface
 */
export interface ExtremePointCreateTagOptions {
    /**
     * Text color as hexadecimal number.
     * @default 0xFFFFFF
     */
    color?: number;

    /**
     * Show an indicator at the centroid of the extreme
     * point tag rectrangle that creates the geometry when
     * clicked.
     * @default true
     */
    indicateCompleter?: boolean;
}
