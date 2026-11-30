/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
    BufferAttribute,
    Line,
    LineBasicMaterial,
} from "three";

export class CellLine extends Line {
    public readonly material: LineBasicMaterial;

    constructor(vertices: number[][]) {
        super();

        this._makeAttributes(vertices);

        this.matrixAutoUpdate = false;
        this.update();
    }

    public dispose(): void {
        this.geometry.dispose();
        this.material.dispose();
    }

    public update(): void {
        this.updateMatrix();
        this.updateMatrixWorld(false);
    }

    private _makeAttributes(vertices: number[][]): void {
        const closedPolygon = vertices.slice();
        closedPolygon.push(vertices[0]);

        let index = 0;
        const positions = new Float32Array(3 * (vertices.length + 1));
        for (const vertex of closedPolygon) {
            positions[index++] = vertex[0];
            positions[index++] = vertex[1];
            positions[index++] = vertex[2];
        }

        this.geometry.setAttribute(
            "position",
            new BufferAttribute(positions, 3));
    }
}
