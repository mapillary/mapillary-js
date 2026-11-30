/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { MapillaryError } from "./MapillaryError";

export class GraphMapillaryError extends MapillaryError {
    constructor(message: string) {
        super(message);

        Object.setPrototypeOf(this, GraphMapillaryError.prototype);

        this.name = "GraphMapillaryError";
    }
}
