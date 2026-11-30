/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { CoverState } from "../cover/CoverState";
import { ComponentConfiguration } from "./ComponentConfiguration";

export interface CoverConfiguration extends ComponentConfiguration {
    id?: string;
    src?: string;
    state?: CoverState;
}
