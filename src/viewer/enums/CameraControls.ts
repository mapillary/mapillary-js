/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Enumeration for camera controls.
 *
 * @description Specifies different modes for how the
 * camera is controlled through pointer, keyboard or
 * other modes of input.
 *
 * @enum {number}
 * @readonly
 */
export enum CameraControls {
    /**
     * Control the camera with custom logic by
     * attaching a custom camera controls
     * instance to the {@link Viewer}.
     */
    Custom,

    /**
     * Control the camera from a birds perspective
     * to get an overview.
     */
    Earth,

    /**
     * Control the camera in a first person view
     * from the street level perspective.
     *
     * @description The virtual viewer camera will
     * be rotated according to the orientation of
     * the images.
     */
    Street,

    /**
     * Control the camera in a first person view
     * from the street level perspective.
     *
     * @description The virtual viewer camera will
     * maintain gravity alignment for its up vector
     * at all times.
     */
    Gravity,
}
