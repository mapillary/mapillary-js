/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import * as vd from "virtual-dom";

export interface VirtualNodeHash {
    name: string;
    vNode: vd.VNode;
}
