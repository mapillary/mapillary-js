/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import dts from 'rollup-plugin-dts';
import { terser } from 'rollup-plugin-terser';
import {
    esm,
    srcInput as input,
    plugins,
    umdOutput,
} from './config/rollup.js';

const unminifiedOutput = Object.assign(
    { file: 'dist/mapillary.unminified.js' },
    umdOutput);

const minifiedOutput = Object.assign(
    { file: 'dist/mapillary.js' },
    umdOutput);

const bundles = [
    esm,
    {
        input,
        output: [
            unminifiedOutput
        ],
        plugins,
    },
    {
        input,
        output: [
            minifiedOutput,
        ],
        plugins: [
            ...plugins,
            terser(),
        ],
    },
    {
        input: 'build/esm/src/mapillary.d.ts',
        output: [
            {
                file: 'dist/mapillary.d.ts',
                format: 'es',
            }
        ],
        plugins: [
            dts(),
        ],
    },
];

export default bundles;
