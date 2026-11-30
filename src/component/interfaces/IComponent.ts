/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { ComponentConfiguration } from "./ComponentConfiguration";

export interface IComponent {
    /**
     * Value indicating if the component is currently active.
     */
    readonly activated: boolean;

    /**
     * Default configuration for the component.
     */
    readonly defaultConfiguration: ComponentConfiguration;

    /**
     * The name of the component. Used when interacting with the
     * component through the Viewer's API.
     */
    readonly name: string;

    /**
     * Configure the component.
     */
    configure(configuration: ComponentConfiguration): void;
}
