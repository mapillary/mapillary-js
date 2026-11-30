/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { IComponent } from "../interfaces/IComponent";
import { ComponentEventType } from "./ComponentEventType";

/**
 * Interface for general component events.
 */
export interface ComponentEvent {
    /**
     * The component object that fired the event.
     */
    target: IComponent;

    /**
     * The event type.
     */
    type: ComponentEventType;
}
