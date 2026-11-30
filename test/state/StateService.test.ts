/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { bootstrap } from "../Bootstrap";
bootstrap();

import { StateService } from "../../src/state/StateService";
import { State } from "../../src/state/State";
import { S2GeometryProvider } from "../../src/api/S2GeometryProvider";

describe("StateService.ctor", () => {
    it("should be contructed", () => {
        let stateService: StateService = new StateService(State.Traversing, new S2GeometryProvider());

        expect(stateService).toBeDefined();
    });
});
