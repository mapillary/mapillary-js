/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { MeshContract } from "../api/contracts/MeshContract";

export function hasReconstructionMesh(mesh: MeshContract): boolean {
    return mesh != null &&
        mesh.vertices.length > 0 &&
        !isDefaultCubeMesh(mesh);
}

export function isDefaultCubeMesh(mesh: MeshContract): boolean {
    if (mesh.vertices.length !== 24 || mesh.faces.length !== 36) {
        return false;
    }

    const radius = Math.abs(mesh.vertices[0]);
    return radius > 0 && mesh.vertices.every(
        (coordinate: number): boolean =>
            Math.abs(Math.abs(coordinate) - radius) < 1e-8);
}
