/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { MapillaryError } from "./MapillaryError";

export class ArgumentMapillaryError extends MapillaryError {
    constructor(message?: string) {
        super(message != null ? message : "The argument is not valid.");

        Object.setPrototypeOf(this, ArgumentMapillaryError.prototype);

        this.name = "ArgumentMapillaryError";
    }
}
