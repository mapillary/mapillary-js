/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Subject } from "rxjs";
import { Transform } from "../../../geo/Transform";
import { PolygonGeometry } from "../geometry/PolygonGeometry";
import { OutlineCreateTag } from "../tag/OutlineCreateTag";
import { CreateVertexHandler } from "./CreateVertexHandler";

export class CreatePolygonHandler extends CreateVertexHandler {
    protected get _create$(): Subject<number[]> {
        return this._tagCreator.createPolygon$;
    }

    protected _addPoint(tag: OutlineCreateTag, basicPoint: number[]): void {
        tag.addPoint(basicPoint);
    }

    protected _getNameExtension(): string {
        return "create-polygon";
    }

    protected _setVertex2d(tag: OutlineCreateTag, basicPoint: number[], transform: Transform): void {
        tag.geometry.setVertex2d((<PolygonGeometry>tag.geometry).polygon.length - 2, basicPoint, transform);
    }
}
