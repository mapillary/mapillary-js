/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
    fragment as textureFragment,
    vertex as textureVertex,
} from "./shaders/texture.glsl";

export interface GLShader {
    fragment: string;
    vertex: string;
}

// tslint:disable-next-line:variable-name
export const Shader: { [name: string]: GLShader; } = {
    texture: {
        fragment: textureFragment,
        vertex: textureVertex,
    },
};
