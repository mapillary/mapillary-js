/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
    TILE_MIN_REQUEST_LEVEL,
    TILE_SIZE,
} from "../../src/tile/interfaces/TileTypes";

describe("MIN_REQUEST_LEVEL", () => {
    it("should return 11", () => {
        expect(TILE_MIN_REQUEST_LEVEL).toBe(11);
    });
});

describe("TILE_SIZE", () => {
    it("should return 1024", () => {
        expect(TILE_SIZE).toBe(1024);
    });
});
