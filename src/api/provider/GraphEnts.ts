/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { IDEnt } from "../ents/IDEnt";
import { SpatialImageEnt } from "../ents/SpatialImageEnt";
import { URLEnt } from "../ents/URLEnt";

export interface GraphGeometry { coordinates: [number, number]; }

export interface GraphCoreImageEnt extends IDEnt {
    computed_geometry: GraphGeometry;
    geometry: GraphGeometry;
    sequence: string;
}

export interface GraphSpatialImageEnt extends SpatialImageEnt {
    merge_cc: number;
    organization: IDEnt;
    sfm_cluster: URLEnt;
    thumb_1024_url: string;
    thumb_2048_url: string;
}

export interface GraphImageEnt extends
    GraphCoreImageEnt,
    GraphSpatialImageEnt { }
