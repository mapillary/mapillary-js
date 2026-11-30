/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/** @ignore */
export type MouseTouchPair = [MouseEvent, MouseEvent] | [Touch, Touch];

/** @ignore */
export type ClientTouch = {
    clientX: number;
    clientY: number;
    shiftKey: boolean;
};
