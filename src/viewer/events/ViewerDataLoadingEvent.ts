/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ViewerEvent } from "./ViewerEvent";

/**
 * Interface for viewer data loading events.
 *
 * @description Fired when any viewer data (image, mesh, metadata, etc)
 * begins loading or changing asyncronously as a result of viewer
 * navigation.
 *
 * Also fired when the data has finished loading and the viewer
 * is able to perform the navigation.
 */
export interface ViewerDataLoadingEvent extends ViewerEvent {
    /**
     * Indicates if the viewer navigation is awaiting data load.
     */
    loading: boolean;

    type: "dataloading";
}
