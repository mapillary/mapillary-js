/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Image as MImage } from "../../src/graph/Image";

import { MockCreator } from "./MockCreator";
import { MockCreatorBase } from "./MockCreatorBase";

export class ImageMockCreator extends MockCreatorBase<MImage> {
    public create(configuration?: { [key: string]: any }): MImage {
        const mock: MImage = new MockCreator().create(MImage, "Image");

        this._mockProperty(
            mock, "image",
            configuration.image ?? new Image());
        this._mockProperty(
            mock, "key",
            configuration.key ?? "key");

        return mock;
    }
}
