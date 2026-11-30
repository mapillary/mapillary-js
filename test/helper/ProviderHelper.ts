/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { DataProviderBase } from "../../src/api/DataProviderBase";
import { GeometryProviderBase } from "../../src/api/GeometryProviderBase";

export class GeometryProvider extends GeometryProviderBase { }

export class DataProvider extends DataProviderBase {
    constructor(geometry?: GeometryProviderBase) {
        super(geometry ?? new GeometryProvider());
    }
}
