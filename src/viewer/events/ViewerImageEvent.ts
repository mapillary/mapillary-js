/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ViewerEvent } from "./ViewerEvent";
import { Image } from "../../graph/Image";

/**
 * Interface for viewer image events.
 */
export interface ViewerImageEvent extends ViewerEvent {
    /**
     * The viewer's current image.
     *
     * @description If the viewer is reset, the emitted
     * image will be null.
     */
    image: Image | null;

    type: "image";
}
