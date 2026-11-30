/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { State } from "../../state/State";
import { CameraVisualizationMode } from "./enums/CameraVisualizationMode";

export function isModeVisible(mode: CameraVisualizationMode): boolean {
    return mode !== CameraVisualizationMode.Hidden;
}

export function isOverviewState(state: State): boolean {
    return state === State.Custom || state === State.Earth;
}
