/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export const perspectiveDistortedCurtainVert = `
#ifdef GL_ES
precision highp float;
#endif
uniform mat4 projectorMat;
varying vec4 vRstq;
varying vec4 vClipPosition;
void main()
{
    vRstq = projectorMat * vec4(position, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vClipPosition = gl_Position;
}
`
