/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { MockCreator } from "./MockCreator";

export abstract class MockCreatorBase<T> {
    private _mockCreator: MockCreator = new MockCreator();

    public abstract create(): T;

    protected _mockProperty<U>(instance: T, propertyName: string, propertyValue: U): void {
        this._mockCreator.mockProperty(instance, propertyName, propertyValue);
    }
}
