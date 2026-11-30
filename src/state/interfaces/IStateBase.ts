/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Camera } from "../../geo/Camera";
import { LngLatAlt } from "../../api/interfaces/LngLatAlt";
import { TransitionMode } from "../TransitionMode";
import { Image } from "../../graph/Image";
import { IGeometryProvider } from "../../mapillary";

export interface ReorientationHint {
    basic: number[];
    forceOnReconstruction: boolean;
}

export interface IStateBase {
    alpha: number;
    camera: Camera;
    currentIndex: number;
    geometry: IGeometryProvider,
    reference: LngLatAlt;
    // Per-image desired basic center [x, y], applied to an image as it becomes
    // current on a motionless (instant) transition so it renders already
    // oriented instead of flashing the carried view for one frame. Shared by
    // reference across state transitions.
    reorientations?: Map<string, ReorientationHint>;
    trajectory: Image[];
    transitionMode: TransitionMode;
    zoom: number;
}
