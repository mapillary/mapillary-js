/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { IDataProvider } from "../interfaces/IDataProvider";
import { ProviderEventType } from "./ProviderEventType";

/**
 * Interface for general provider events.
 */
export interface ProviderEvent {
    /**
     * Data provider target that emitted the event.
     */
    target: IDataProvider;

    /**
     * Provider event type.
     */
    type: ProviderEventType;
}
