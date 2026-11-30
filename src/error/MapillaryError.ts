/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * @class MapillaryError
 *
 * @classdesc Generic Mapillary error.
 */
export class MapillaryError extends Error {
    constructor(message?: string) {
        super(message);

        Object.setPrototypeOf(this, MapillaryError.prototype);

        this.name = "MapillaryError";
    }
}
