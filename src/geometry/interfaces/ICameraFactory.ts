/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ICamera } from "./ICamera";

export interface ICameraFactory {
    makeCamera(type: string, parameters: number[]): ICamera;
}
