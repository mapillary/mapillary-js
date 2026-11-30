/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { IViewer } from "../interfaces/IViewer";
import { ViewerEventType } from "./ViewerEventType";

/**
 * Interface for general viewer events.
 */
export interface ViewerEvent {
    /**
     * The viewer object that fired the event.
     */
    target: IViewer;

    /**
     * The event type.
     */
    type: ViewerEventType;
}
