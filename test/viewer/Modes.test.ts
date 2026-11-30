/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { State } from "../../src/state/State";
import { cameraControlsToState } from "../../src/viewer/Modes";
import { CameraControls } from "../../src/viewer/enums/CameraControls";

describe("cameraControlsToState", () => {
    it("converts to valid states", () => {
        expect(cameraControlsToState(CameraControls.Custom))
            .toBe(State.Custom);
        expect(cameraControlsToState(CameraControls.Earth))
            .toBe(State.Earth);
        expect(cameraControlsToState(CameraControls.Street))
            .toBe(State.Traversing);
        expect(cameraControlsToState(<CameraControls>-1))
            .toBe(null);
    });
});
