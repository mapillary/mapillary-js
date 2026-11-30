/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { SpatialImageEnt } from "./SpatialImageEnt";
import { CoreImageEnt } from "./CoreImageEnt";

/**
 * Ent representing image properties.
 */
export interface ImageEnt extends CoreImageEnt, SpatialImageEnt { }
