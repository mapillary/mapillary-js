/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Subscription } from "rxjs";

export class SubscriptionHolder {
    private _subscriptions: Subscription[] = [];

    public push(subscription: Subscription): void {
        this._subscriptions.push(subscription);
    }

    public unsubscribe(): void {
        for (const sub of this._subscriptions) {
            sub.unsubscribe();
        }

        this._subscriptions = [];
    }
}
