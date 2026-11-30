/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */


import { SpatialComponent } from "../../../src/component/spatial/SpatialComponent";
import { ContainerMockCreator } from "../../helper/ContainerMockCreator";
import { NavigatorMockCreator } from "../../helper/NavigatorMockCreator";

describe("SpatialComponent.ctor", () => {
    it("should be defined", () => {
        const component: SpatialComponent =
            new SpatialComponent(
                SpatialComponent.componentName,
                new ContainerMockCreator().create(),
                new NavigatorMockCreator().create());

        expect(component).toBeDefined();
    });
});

describe("SpatialComponent.deactivate", () => {
    it("should deactivate properly", () => {
        const component: SpatialComponent =
            new SpatialComponent(
                SpatialComponent.componentName,
                new ContainerMockCreator().create(),
                new NavigatorMockCreator().create());

        component.activate();
        component.deactivate();
    });
});
