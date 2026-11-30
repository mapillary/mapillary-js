/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Enumeration for component size.
 * @enum {number}
 * @readonly
 * @description May be used by a component to allow for resizing
 * of the UI elements rendered by the component.
 */
export enum ComponentSize {
    /**
     * Automatic size. The size of the elements will automatically
     * change at a predefined threshold.
     */
    Automatic,

    /**
     * Large size. The size of the elements will be fixed until another
     * component size is configured.
     */
    Large,

    /**
     * Small size. The size of the elements will be fixed until another
     * component size is configured.
     */
    Small,
}
