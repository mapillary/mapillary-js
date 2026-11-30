/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export enum RenderPass {
    /**
     * Occurs after the background render pass.
     */
    Opaque,

    /**
     * Occurs last in the render sequence, after the opaque render pass.
     */
    Transparent,
}
