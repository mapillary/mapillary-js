/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Geometry } from "../tag/geometry/Geometry";
import { ComponentEvent } from "./ComponentEvent";

/**
 * Interface for component geometry events.
 */
export interface ComponentGeometryEvent extends ComponentEvent {
    /**
     * Geometry related to the event.
     */
    geometry: Geometry;

    type: "geometrycreate";
}
