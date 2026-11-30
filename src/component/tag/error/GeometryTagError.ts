/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { MapillaryError } from "../../../error/MapillaryError";

export class GeometryTagError extends MapillaryError {
    constructor(message?: string) {
        super(message != null ? message : "The provided geometry value is incorrect");

        Object.setPrototypeOf(this, GeometryTagError.prototype);

        this.name = "GeometryTagError";
    }
}
