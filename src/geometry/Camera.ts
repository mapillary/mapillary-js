/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
    CameraParameters,
    CameraUniforms,
    ICamera,
} from "./interfaces/ICamera";

export abstract class Camera implements ICamera {
    public readonly parameters: CameraParameters = {};
    public readonly uniforms: CameraUniforms = {};

    constructor(
        public readonly type: string,
        public readonly projectToSfmFunction: string) { }

    public abstract bearingFromSfm(_point: number[]): number[];
    public abstract projectToSfm(_point: number[]): number[];
}
