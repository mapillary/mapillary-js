/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export const vertex = /* glsl */`
#include <uniforms_vertex>
#include <varyings_vertex>

void main()
{
    #include <extrinsic_vertex>
    #include <gl_position_vertex>
}
`;

export const fragment = /* glsl */`
#include <precision_fragment>
#include <common>
#include <uniforms_fragment>
#include <varyings_fragment>
#include <coordinates>
#expand <parameters>
#expand <uniforms>
#expand <project_to_sfm_definition>

void main()
{
    #include <bearing_fragment>
    #expand <project_to_sfm_invocation>
    #include <map_color_fragment>
    #include <gl_frag_color_fragment>
}
`;
