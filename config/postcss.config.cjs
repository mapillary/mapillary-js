/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

module.exports = {
    plugins: [
        require('autoprefixer'),
        require('postcss-inline-svg')({
            paths: ['./styles'],
            encode: svg => Buffer.from(svg).toString('base64'),
            transform: encoded => `"data:image/svg+xml;base64,${encoded}"`
        }),
    ],
};
