/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
    map,
    filter,
} from "rxjs/operators";
import { Subscription } from "rxjs";
import { PointGeometry } from "../geometry/PointGeometry";
import { CreateHandlerBase } from "./CreateHandlerBase";

export class CreatePointHandler extends CreateHandlerBase {
    private _geometryCreatedSubscription: Subscription;

    protected _enableCreate(): void {
        this._container.mouseService.deferPixels(this._name, 4);

        this._geometryCreatedSubscription = this._mouseEventToBasic$(this._container.mouseService.proximateClick$).pipe(
            filter(this._validateBasic),
            map(
                (basic: number[]): PointGeometry => {
                    return new PointGeometry(basic);
                }))
            .subscribe(this._geometryCreated$);
    }

    protected _disableCreate(): void {
        this._container.mouseService.undeferPixels(this._name);

        this._geometryCreatedSubscription.unsubscribe();
    }

    protected _getNameExtension(): string {
        return "create-point";
    }
}
