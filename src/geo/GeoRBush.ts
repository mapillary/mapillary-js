/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { BBox } from "rbush";
import RBush from "rbush";

import { LngLat } from "../api/interfaces/LngLat";

export class GeoRBush<T extends LngLat> extends RBush<T> {
    public compareMinX(a: T, b: T): number {
        return a.lng - b.lng;
    }

    public compareMinY(a: T, b: T): number {
        return a.lat - b.lat;
    }

    public toBBox(item: T): BBox {
        return {
            minX: item.lng,
            minY: item.lat,
            maxX: item.lng,
            maxY: item.lat,
        };
    }
}
