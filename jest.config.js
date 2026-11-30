/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

export default {
  collectCoverage: true,
  collectCoverageFrom: ["<rootDir>/src/**/*"],
  coveragePathIgnorePatterns: [
    "<rootDir>/src/api/contracts/",
    "<rootDir>/src/api/ents/",
    "<rootDir>/src/export/",
    "<rootDir>/src/component/shaders/",
    "<rootDir>/src/mapillary.js",
    "<rootDir>/src/viewer/events/",
    "<rootDir>/src/viewer/options/",
    "interfaces",
  ],
  coverageProvider: "babel",
  moduleDirectories: ["node_modules"],
  moduleFileExtensions: ["js"],
  rootDir: "build/cjs",
  slowTestThreshold: 1,
  testEnvironment: "jsdom",
  testRunner: "jest-jasmine2",
  watchman: false,
};
