/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import * as THREE from "three";
import { Spatial } from "../../src/geo/Spatial";

export class GeoHelper {
    private spatial: Spatial = new Spatial();

    public getTranslation(r: number[], C: number[]): number[] {
        let R: THREE.Matrix4 = this.spatial.rotationMatrix(r);
        let t: number[] = new THREE.Vector3().fromArray(C).applyMatrix4(R).multiplyScalar(-1).toArray();

        return t;
    }
}
