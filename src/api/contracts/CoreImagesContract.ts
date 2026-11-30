/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { CoreImageEnt } from "../ents/CoreImageEnt";

/**
 * Contract describing core image results.
 */
export interface CoreImagesContract {
    /**
     * Geometry cell ID.
     */
    cell_id: string;

    /**
     * Array of core image ents.
     */
    images: CoreImageEnt[];
}
