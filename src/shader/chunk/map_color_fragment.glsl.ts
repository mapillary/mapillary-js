/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export default /* glsl */`
    vec2 uv = sfmToUv(sfm, scale);

    vec4 mapColor;
    if (all(bvec4(greaterThanEqual(uv, vec2(0.0)),
                  lessThanEqual(   uv, vec2(1.0))))) {
        mapColor = vec4(vec3(texture2D(map, uv)), opacity);
    } else {
        const lowp vec4 blackColor = vec4(vec3(0.0), 1.0);
        mapColor = blackColor;
    }`;
