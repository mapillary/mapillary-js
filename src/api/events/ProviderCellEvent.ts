/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ProviderEvent } from "./ProviderEvent";

/**
 *
 * Interface for data provider cell events.
 */
export interface ProviderCellEvent extends ProviderEvent {
    /**
     * Cell ids for cells where data have been created.
     */
    cellIds: string[];

    /**
     * Provider event type.
     */
    type: "datacreate";
}
