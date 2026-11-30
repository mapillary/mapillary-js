/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ProviderEvent } from "./ProviderEvent";

/**
 *
 * Interface for data provider cluster events.
 */
export interface ProviderClusterEvent extends ProviderEvent {
    /**
     * Cluster ids for clusters that have been deleted.
     */
    clusterIds: string[];

    /**
     * Provider event type.
     */
    type: "datadelete";
}
