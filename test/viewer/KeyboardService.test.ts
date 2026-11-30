/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */


import { KeyboardService } from "../../src/viewer/KeyboardService";
import { EventHelper } from "../helper/EventHelper";

describe("KeyboardService.ctor", () => {
    it("should be definded", () => {
        const canvasContainer: HTMLElement = document.createElement("div");

        const keyboardService: KeyboardService = new KeyboardService(canvasContainer);

        expect(keyboardService).toBeDefined();
    });
});

describe("KeyboardService.keyDown$", () => {
    it("should emit", (done: Function) => {
        const canvasContainer: HTMLElement = document.createElement("div");

        const keyboardService: KeyboardService = new KeyboardService(canvasContainer);

        keyboardService.keyDown$
            .subscribe(
                (event: KeyboardEvent): void => {
                    expect(event).toBeDefined();
                    expect(event.type).toBe("keydown");
                    expect(event.key).toBe("+");

                    done();
                });

        const keyboardEvent: KeyboardEvent = EventHelper.createKeyboardEvent("keydown", { key: "+" });
        canvasContainer.dispatchEvent(keyboardEvent);
    });
});

describe("KeyboardService.keyUp$", () => {
    it("should emit", (done: Function) => {
        const canvasContainer: HTMLElement = document.createElement("div");

        const keyboardService: KeyboardService = new KeyboardService(canvasContainer);

        keyboardService.keyUp$
            .subscribe(
                (event: KeyboardEvent): void => {
                    expect(event).toBeDefined();
                    expect(event.type).toBe("keyup");
                    expect(event.key).toBe("+");

                    done();
                });

        const keyboardEvent: KeyboardEvent = EventHelper.createKeyboardEvent("keyup", { key: "+" });
        canvasContainer.dispatchEvent(keyboardEvent);
    });
});
