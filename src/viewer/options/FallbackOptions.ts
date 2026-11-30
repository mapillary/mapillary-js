/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { NavigationFallbackConfiguration }
    from "../../component/interfaces/NavigationFallbackConfiguration";

/**
 * Interface for the fallback component options that can be
 * provided to the viewer when the browser does not have
 * WebGL support.
 *
 * @interface
 */
export interface FallbackOptions {

    /**
     * Show static images without pan, zoom, or transitions.
     *
     * @description Fallback for `image` when WebGL is not supported.
     *
     * @default false
     */
    image?: boolean;

    /**
     * Show static navigation arrows in the corners.
     *
     * @description Fallback for `direction` and `sequence` when WebGL is not supported.
     *
     * @default false
     */
    navigation?: boolean | NavigationFallbackConfiguration;
}
