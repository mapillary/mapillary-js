/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Marker } from "../marker/marker/Marker";
import { ComponentEvent } from "./ComponentEvent";

/**
 * Interface for component marker events.
 */
export interface ComponentMarkerEvent extends ComponentEvent {
    /**
     * The marker that was affected by the event.
     */
    marker: Marker;

    type:
    | "markerdragend"
    | "markerdragstart"
    | "markerposition";
}
