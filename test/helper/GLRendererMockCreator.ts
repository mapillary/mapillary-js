/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Subject } from "rxjs";
import { GLRenderer } from "../../src/render/GLRenderer";
import { GLRenderHash } from "../../src/render/interfaces/IGLRenderHash";

import { MockCreator } from "./MockCreator";
import { MockCreatorBase } from "./MockCreatorBase";

export class GLRendererMockCreator extends MockCreatorBase<GLRenderer> {
    public create(): GLRenderer {
        const mock = new MockCreator().create(GLRenderer, "GLRenderer");

        this._mockProperty(mock, "webGLRenderer$", new Subject<THREE.WebGLRenderer>());
        this._mockProperty(mock, "render$", new Subject<GLRenderHash>());
        this._mockProperty(mock, "opaqueRender$", new Subject<void>());
        this._mockProperty(mock, "transparentRender$", new Subject<void>());

        return mock;
    }
}
