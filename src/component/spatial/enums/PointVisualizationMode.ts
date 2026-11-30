/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export enum PointVisualizationMode {
    /**
     * Points are hidden.
     */
    Hidden,

    /**
     * Visualize points with original colors.
     */
    Original,

    /**
     * Paint all points belonging to a specific
     * cluster with the same random color.
     */
    Cluster,
}
