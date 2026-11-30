/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Subject } from "rxjs";
import { TouchService } from "../../src/viewer/TouchService";

import { MockCreator } from "./MockCreator";
import { MockCreatorBase } from "./MockCreatorBase";

export class TouchServiceMockCreator extends MockCreatorBase<TouchService> {
    public create(): TouchService {
        const mock: TouchService = new MockCreator().create(TouchService, "TouchService");

        this._mockProperty(mock, "activate$", new Subject<boolean>());
        this._mockProperty(mock, "active$", new Subject<boolean>());
        this._mockProperty(mock, "doubleTap$", new Subject<TouchEvent>());
        this._mockProperty(mock, "pinch$", new Subject<TouchEvent>());
        this._mockProperty(mock, "pinchStart$", new Subject<TouchEvent>());
        this._mockProperty(mock, "pinchEnd$", new Subject<TouchEvent>());
        this._mockProperty(mock, "singleTouchDragStart$", new Subject<TouchEvent>());
        this._mockProperty(mock, "singleTouchDrag$", new Subject<TouchEvent>());
        this._mockProperty(mock, "singleTouchDragEnd$", new Subject<TouchEvent>());
        this._mockProperty(mock, "touchEnd$", new Subject<TouchEvent>());
        this._mockProperty(mock, "touchCancel$", new Subject<TouchEvent>());
        this._mockProperty(mock, "touchMove$", new Subject<TouchEvent>());
        this._mockProperty(mock, "touchStart$", new Subject<TouchEvent>());

        return mock;
    }
}
