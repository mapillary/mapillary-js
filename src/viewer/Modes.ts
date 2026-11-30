/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { State } from "../state/State";
import { CameraControls } from "./enums/CameraControls";

export function cameraControlsToState(cameraControls: CameraControls): State {
    switch (cameraControls) {
        case CameraControls.Custom:
            return State.Custom;
        case CameraControls.Earth:
            return State.Earth;
        case CameraControls.Gravity:
            return State.GravityTraversing;
        case CameraControls.Street:
            return State.Traversing;
        default:
            return null;
    }
}
