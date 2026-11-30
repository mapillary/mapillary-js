/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { IGeometryProvider } from "./interfaces/IGeometryProvider";

export function connectedComponent(
    cellId: string,
    depth: number,
    geometry: IGeometryProvider)
    : string[] {

    const cells = new Set<string>();
    cells.add(cellId);
    connectedComponentRecursive(cells, [cellId], 0, depth, geometry);
    return Array.from(cells);
}

function connectedComponentRecursive(
    cells: Set<string>,
    current: string[],
    currentDepth: number,
    maxDepth: number,
    geometry: IGeometryProvider)
    : void {

    if (currentDepth >= maxDepth) { return; }

    const adjacent: string[] = [];
    for (const cellId of current) {
        const aCells = geometry.getAdjacent(cellId);
        adjacent.push(...aCells);
    }

    const newCells: string[] = [];
    for (const a of adjacent) {
        if (cells.has(a)) { continue; }
        cells.add(a);
        newCells.push(a);
    }

    connectedComponentRecursive(
        cells,
        newCells,
        currentDepth + 1,
        maxDepth,
        geometry);
}
