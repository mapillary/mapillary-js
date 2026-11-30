/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { LngLatAlt } from "../../api/interfaces/LngLatAlt";
import { enuToGeodetic, geodeticToEnu } from "../../geo/GeoCoords";

export const SPATIAL_DEFAULT_COLOR = 0xFFFFFF;

export function resetEnu(reference: LngLatAlt, prevEnu: number[], prevReference: LngLatAlt): number[] {
    const [prevX, prevY, prevZ] = prevEnu;
    const [lng, lat, alt] = enuToGeodetic(
        prevX,
        prevY,
        prevZ,
        prevReference.lng,
        prevReference.lat,
        prevReference.alt);

    return geodeticToEnu(
        lng,
        lat,
        alt,
        reference.lng,
        reference.lat,
        reference.alt);
}
