/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {
    angleDelta,
    bearing,
    bearingToBasicX,
    haversineDist,
    ReorientationEngine,
    ReorientationImage,
    ReorientationProvider,
    wrapDelta,
} from "../../../src/component/reorientation/ReorientationEngine";

describe("ReorientationEngine.math", () => {
    it("computes an eastward bearing as ~90 degrees", () => {
        expect(bearing(0, 0, 0, 0.001)).toBeCloseTo(90, 1);
    });

    it("computes a northward bearing as ~0 degrees", () => {
        expect(bearing(0, 0, 0.001, 0)).toBeCloseTo(0, 1);
    });

    it("wraps angle deltas to the shortest arc", () => {
        expect(angleDelta(10, 350)).toBeCloseTo(20, 6);
        expect(angleDelta(0, 180)).toBeCloseTo(180, 6);
    });

    it("frames compass-forward at basic-x 0.5", () => {
        expect(bearingToBasicX(90, 90)).toBeCloseTo(0.5, 6);
    });

    it("offsets basic-x by the travel/compass difference", () => {
        // Travelling east (90) while the image faces north (0): the travel
        // direction sits a quarter-turn clockwise -> basic-x 0.75.
        expect(bearingToBasicX(90, 0)).toBeCloseTo(0.75, 6);
    });

    it("wraps basic-x deltas into the signed half-open range", () => {
        expect(wrapDelta(0.1)).toBeCloseTo(0.1, 6);
        expect(wrapDelta(0.9)).toBeCloseTo(-0.1, 6);
        expect(wrapDelta(-0.9)).toBeCloseTo(0.1, 6);
    });

    it("measures distance between nearby points in meters", () => {
        expect(haversineDist(0, 0, 0, 0.0001)).toBeGreaterThan(10);
        expect(haversineDist(0, 0, 0, 0.0001)).toBeLessThan(13);
    });
});

type Fixture = { [id: string]: ReorientationImage };

function provider(images: Fixture, seqIds: string[]): ReorientationProvider {
    return {
        fetchImage: (id: string): Promise<ReorientationImage> => {
            const image = images[String(id)];
            return image ?
                Promise.resolve(image) :
                Promise.reject(new Error("missing " + id));
        },
        fetchSeqIds: (_seqId: string): Promise<string[]> =>
            Promise.resolve(seqIds.slice()),
        cacheImage: (image: ReorientationImage): void => {
            images[image.id] = image;
        },
    };
}

function spherical(
    id: string,
    lat: number,
    lng: number,
    cca: number,
    ts: number,
    originalLat?: number,
    originalLng?: number,
    viewCompassAngle?: number): ReorientationImage {
    return {
        id,
        lat,
        lng,
        originalLat,
        originalLng,
        cca,
        viewCompassAngle,
        cam: "spherical",
        seq: "s",
        ts,
    };
}

describe("ReorientationEngine.precompute", () => {
    it("warms the configured sequence window in one batch", async () => {
        const images: Fixture = {
            a: spherical("a", 0, -0.0001, 0, 1000),
            b: spherical("b", 0, 0, 0, 2000),
            c: spherical("c", 0, 0.0001, 0, 3000),
            d: spherical("d", 0, 0.0002, 0, 4000),
            e: spherical("e", 0, 0.0003, 0, 5000),
        };
        const dataProvider = provider(images, ["a", "b", "c", "d", "e"]);
        dataProvider.fetchImages = jasmine.createSpy("fetchImages")
            .and.callFake((ids: string[]): Promise<ReorientationImage[]> =>
                Promise.resolve(ids.map(id => images[id])));
        const engine = new ReorientationEngine(dataProvider);

        await engine.precompute("b", images.b, 2);

        expect(dataProvider.fetchImages).toHaveBeenCalledWith(["a", "c"]);
        expect(dataProvider.fetchImages).toHaveBeenCalledWith(["d", "e"]);
        expect(engine.get("b").valid).toBe(true);
    });

    it("recomputes provisional metadata when the loaded seed changes", async () => {
        const images: Fixture = {
            a: spherical("a", 0, -0.0001, 0, 1000),
            b: spherical("b", 0, 0, 0, 2000),
            c: spherical("c", 0, 0.0001, 0, 3000),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));
        await engine.precompute("b", images.b, 0);
        expect(engine.get("b").basicX).toBeCloseTo(0.75, 2);

        const loaded = { ...images.b, cca: 90, viewCompassAngle: 90 };
        await engine.precompute("b", loaded, 0);

        expect(engine.get("b").cca).toBe(90);
        expect(engine.get("b").basicX).toBeCloseTo(0.5, 2);
    });

    it("frames the travel direction for a moving image", async () => {
        // Straight eastward run, ~11 m apart, 1 s apart -> ~11 m/s, facing
        // north (cca 0) so travel east maps to basic-x 0.75. (capturedAt is an
        // epoch in ms, so use nonzero timestamps.)
        const images: Fixture = {
            a: spherical("a", 0, 0.0000, 0, 1000),
            b: spherical("b", 0, 0.0001, 0, 2000),
            c: spherical("c", 0, 0.0002, 0, 3000),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.valid).toBe(true);
        expect(result.moving).toBe(true);
        expect(result.nextId).toBe("c");
        expect(result.basicX).toBeCloseTo(0.75, 2);
    });

    it("frames travel against a distinct panorama-view axis", async () => {
        const images: Fixture = {
            a: spherical("a", 0.0002, 0, 180, 1000, undefined, undefined, 90),
            b: spherical("b", 0.0001, 0, 180, 2000, undefined, undefined, 90),
            c: spherical("c", 0, 0, 180, 3000, undefined, undefined, 90),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.travel).toBeCloseTo(180, 1);
        expect(result.cca).toBeCloseTo(180, 1);
        expect(result.viewCompassAngle).toBeCloseTo(90, 1);
        expect(result.basicX).toBeCloseTo(0.75, 2);
    });

    it("uses raw compass when reconstructed heading conflicts with travel", async () => {
        const current = spherical("b", 0, 0, 0, 2000);
        current.computedCca = 0;
        current.originalCca = 90;
        const next = spherical("c", 0, 0.0001, 90, 3000);
        next.computedCca = 90;
        next.originalCca = 90;
        const images: Fixture = {
            a: spherical("a", 0, -0.0001, 90, 1000),
            b: current,
            c: next,
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.computedCompassOutlier).toBe(true);
        expect(result.cca).toBeCloseTo(0, 1);
        expect(result.viewCompassAngle).toBeCloseTo(90, 1);
        expect(result.basicX).toBeCloseTo(0.5, 2);
    });

    it("rejects a perspective heading that conflicts with raw travel", async () => {
        const current = spherical("b", 0, 0, 150, 2000, 0, 0);
        current.cam = "perspective";
        current.computedCca = 150;
        current.originalCca = 90;
        const next = spherical("c", 0, 0.0001, 150, 3000, 0, 0.0001);
        next.cam = "perspective";
        next.computedCca = 150;
        next.originalCca = 90;
        const engine = new ReorientationEngine(provider(
            { b: current, c: next }, ["b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.valid).toBe(true);
        expect(result.cam).toBe("perspective");
        expect(result.computedCompassOutlier).toBe(true);
        expect(result.originalTravel).toBeCloseTo(90, 1);
        expect(result.viewCompassAngle).toBeCloseTo(90, 1);
    });

    it("keeps a perspective heading that agrees with raw capture data", async () => {
        const current = spherical("b", 0, 0, 100, 2000, 0, 0);
        current.cam = "perspective";
        current.computedCca = 100;
        current.originalCca = 90;
        const next = spherical("c", 0, 0.0001, 100, 3000, 0, 0.0001);
        next.cam = "perspective";
        next.computedCca = 100;
        next.originalCca = 90;
        const engine = new ReorientationEngine(provider(
            { b: current, c: next }, ["b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.valid).toBe(true);
        expect(result.computedCompassOutlier).toBe(false);
        expect(result.viewCompassAngle).toBeCloseTo(100, 1);
    });

    it("keeps reconstructed heading when raw compass conflicts with travel", async () => {
        const current = spherical("b", 0, 0, 0, 2000);
        current.computedCca = 0;
        current.originalCca = 180;
        const next = spherical("c", 0, 0.0001, 90, 3000);
        next.computedCca = 90;
        next.originalCca = 90;
        const images: Fixture = {
            a: spherical("a", 0, -0.0001, 90, 1000),
            b: current,
            c: next,
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.computedCompassOutlier).toBe(false);
        expect(result.viewCompassAngle).toBeCloseTo(0, 1);
        expect(result.basicX).toBeCloseTo(0.75, 2);
    });

    it("keeps a stable reconstructed-to-raw compass calibration", async () => {
        const current = spherical("b", 0, 0, 270, 2000);
        current.computedCca = 270;
        current.originalCca = 90;
        const next = spherical("c", 0, 0.0001, 270, 3000);
        next.computedCca = 270;
        next.originalCca = 90;
        const images: Fixture = {
            a: spherical("a", 0, -0.0001, 270, 1000),
            b: current,
            c: next,
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.computedCompassOutlier).toBe(false);
        expect(result.reconstructionDiscontinuity).toBe(false);
        expect(result.viewCompassAngle).toBeCloseTo(270, 1);
        expect(result.basicX).toBeCloseTo(0, 2);
    });

    it("rejects an abrupt reconstructed calibration change", async () => {
        const previous = spherical("a", 0, -0.0001, 90, 1000);
        previous.computedCca = 90;
        previous.originalCca = 90;
        const current = spherical("b", 0, 0, 270, 2000);
        current.computedCca = 270;
        current.originalCca = 90;
        const next = spherical("c", 0, 0.0001, 270, 3000);
        next.computedCca = 270;
        next.originalCca = 90;
        const following = spherical("d", 0, 0.0002, 270, 4000);
        following.computedCca = 270;
        following.originalCca = 90;
        const images: Fixture = {
            a: previous,
            b: current,
            c: next,
            d: following,
        };
        const engine = new ReorientationEngine(
            provider(images, ["a", "b", "c", "d"]));

        await engine.precompute("b");
        await engine.precompute("c");
        const result = engine.get("b");
        const continued = engine.get("c");

        expect(result.computedCompassOutlier).toBe(true);
        expect(result.reconstructionDiscontinuity).toBe(true);
        expect(result.viewCompassAngle).toBeCloseTo(90, 1);
        expect(result.basicX).toBeCloseTo(0.5, 2);
        expect(continued.computedCompassOutlier).toBe(true);
        expect(continued.reconstructionDiscontinuity).toBe(false);
    });

    it("uses the original track when computed speed is impossible", async () => {
        const images: Fixture = {
            a: spherical("a", 0, 0, 90, 1000, 0, 0),
            b: spherical("b", 0.001, 0, 90, 1040, 0, 0.00006),
            c: spherical("c", 0.00101, 0, 90, 1080, 0, 0.00012),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));

        await engine.precompute("a");
        await engine.precompute("b");

        expect(engine.get("a").travel).toBeCloseTo(90, 1);
        expect(engine.get("b").travel).toBeCloseTo(90, 1);
    });

    it("uses the original track when computed geometry reverses", async () => {
        const images: Fixture = {
            a: spherical("a", 0, 0, 90, 1000, 0, 0),
            b: spherical("b", 0, 0.00018, 90, 3000, 0, 0.00018),
            c: spherical("c", 0, 0.00004, 90, 5000, 0, 0.00036),
            d: spherical("d", 0, 0.00054, 90, 7000, 0, 0.00054),
        };
        const engine = new ReorientationEngine(
            provider(images, ["a", "b", "c", "d"]));

        await engine.precompute("a");
        await engine.precompute("b");
        await engine.precompute("c");

        expect(engine.get("b").travel).toBeCloseTo(90, 1);
        expect(engine.get("b").basicX).toBeCloseTo(0.5, 2);
        expect(engine.get("c").travel).toBeCloseTo(90, 1);
    });

    it("uses the original track when computed geometry points sideways", async () => {
        const images: Fixture = {
            a: spherical("a", 0, 0, 90, 1000, 0, 0),
            b: spherical("b", -0.0000819, 0.0000574, 90, 3000, 0, 0.0001),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b"]));

        await engine.precompute("a");

        expect(engine.get("a").travel).toBeCloseTo(90, 1);
        expect(engine.get("a").basicX).toBeCloseTo(0.5, 2);
    });

    it("keeps a coherent computed track when raw positions zigzag", async () => {
        const previous = spherical(
            "a", 47.359316158503, 8.522159587028, 148.26818781405,
            1768975532063, 47.359348856991, 8.5221314103916);
        previous.computedCca = 148.26818781405;
        previous.originalCca = 210.92003060148;
        const current = spherical(
            "b", 47.359301627069, 8.5221372232107, 148.10483449986,
            1768975533663, 47.359324640976, 8.5221127109815);
        current.computedCca = 148.10483449986;
        current.originalCca = 208.06971887641;
        const next = spherical(
            "c", 47.359291658286, 8.5221209467221, 147.99487211037,
            1768975534743, 47.359297753971, 8.522101362013);
        next.computedCca = 147.99487211037;
        next.originalCca = 163.10847738317;
        const engine = new ReorientationEngine(provider(
            { a: previous, b: current, c: next }, ["a", "b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.travel).toBeCloseTo(227.9, 1);
        expect(result.basicX).toBeCloseTo(0.72, 2);
    });

    it("uses raw track and compass when both computed values jump", async () => {
        const current = spherical("b", 0, 0.00018, 0, 3000, 0, 0.00018);
        current.computedCca = 0;
        current.originalCca = 90;
        const next = spherical("c", 0, 0.00004, 90, 5000, 0, 0.00036);
        next.computedCca = 90;
        next.originalCca = 90;
        const images: Fixture = {
            a: spherical("a", 0, 0, 90, 1000, 0, 0),
            b: current,
            c: next,
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b", "c"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.travel).toBeCloseTo(90, 1);
        expect(result.computedCompassOutlier).toBe(true);
        expect(result.viewCompassAngle).toBeCloseTo(90, 1);
        expect(result.basicX).toBeCloseTo(0.5, 2);
    });

    it("accepts a low-speed step as a turn when compass agrees", async () => {
        // ~11 m apart but 100 s apart -> ~0.11 m/s (below movingSpeedMps),
        // yet compass (90) agrees with eastward travel, so it counts.
        const images: Fixture = {
            a: spherical("a", 0, 0.0000, 90, 1000),
            b: spherical("b", 0, 0.0001, 90, 101000),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b"]));

        await engine.precompute("a");
        const result = engine.get("a");

        expect(result.valid).toBe(true);
        expect(result.moving).toBe(true);
    });

    it("faces incoming travel on the last image in a sequence", async () => {
        const images: Fixture = {
            a: spherical("a", 0, 0.0000, 0, 0),
            b: spherical("b", 0, 0.0001, 0, 1000),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.valid).toBe(true);
        expect(result.prevId).toBe("a");
        expect(result.nextId).toBeUndefined();
        expect(result.travel).toBeCloseTo(90, 1);
        expect(result.basicX).toBeCloseTo(0.75, 2);
    });

    it("uses raw compass at an endpoint calibration discontinuity", async () => {
        const previous = spherical("a", 0, 0.0000, 90, 0);
        previous.computedCca = 90;
        previous.originalCca = 90;
        const endpoint = spherical("b", 0, 0.0001, 270, 1000);
        endpoint.computedCca = 270;
        endpoint.originalCca = 90;
        const engine = new ReorientationEngine(provider(
            { a: previous, b: endpoint }, ["a", "b"]));

        await engine.precompute("b");
        const result = engine.get("b");

        expect(result.valid).toBe(true);
        expect(result.computedCompassOutlier).toBe(true);
        expect(result.reconstructionDiscontinuity).toBe(true);
        expect(result.viewCompassAngle).toBeCloseTo(90, 1);
        expect(result.basicX).toBeCloseTo(0.5, 2);
    });

    it("invalidates a sequence with no travel segment", async () => {
        const images: Fixture = {
            a: spherical("a", 0, 0.0000, 0, 0),
        };
        const engine = new ReorientationEngine(provider(images, ["a"]));

        await engine.precompute("a");
        const result = engine.get("a");

        expect(result.valid).toBe(false);
        expect(result.reason).toBe("End of sequence");
    });

    it("skips unsupported camera types", async () => {
        const images: Fixture = {
            a: { id: "a", lat: 0, lng: 0, cca: 0, cam: "fisheye", seq: "s", ts: 0 },
            b: spherical("b", 0, 0.0001, 0, 1000),
        };
        const engine = new ReorientationEngine(provider(images, ["a", "b"]));

        await engine.precompute("a");
        const result = engine.get("a");

        expect(result.valid).toBe(false);
        expect(result.reason).toContain("Camera");
    });

    it("reuses the cache instead of recomputing", async () => {
        let fetches = 0;
        const base = provider(
            {
                a: spherical("a", 0, 0.0000, 0, 0),
                b: spherical("b", 0, 0.0001, 0, 1000),
                c: spherical("c", 0, 0.0002, 0, 2000),
            },
            ["a", "b", "c"]);
        const counting: ReorientationProvider = {
            fetchImage: (id: string) => { fetches++; return base.fetchImage(id); },
            fetchSeqIds: base.fetchSeqIds,
        };
        const engine = new ReorientationEngine(counting);

        await engine.precompute("b");
        const before = fetches;
        await engine.precompute("b");

        expect(fetches).toBe(before);
    });
});
