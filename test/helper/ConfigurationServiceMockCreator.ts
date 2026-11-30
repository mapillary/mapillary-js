/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Subject } from "rxjs";

import { MockCreator } from "./MockCreator";
import { MockCreatorBase } from "./MockCreatorBase";

import { ConfigurationService } from "../../src/viewer/ConfigurationService";

export class ConfigurationServiceMockCreator extends
    MockCreatorBase<ConfigurationService> {
    public create(): ConfigurationService {
        const mock: ConfigurationService =
            new MockCreator()
                .create(ConfigurationService, "ConfigurationService");

        this._mockProperty(
            mock,
            "exploreUrl$",
            new Subject<string>());
        this._mockProperty(
            mock,
            "imageTiling$",
            new Subject<boolean>());

        return mock;
    }
}
