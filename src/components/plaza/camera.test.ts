import { describe, expect, it } from "vitest";
import { floorPoint, followPosition } from "./camera";

describe("Panoramic plaza camera", () => {
  it("follows the player within the panorama without exposing empty edges", () => {
    expect(followPosition(400, 700, 1260, 700, 1, 50, 70)).toEqual({ x: -430, y: 0 });
    expect(followPosition(400, 700, 1260, 700, 1, 98, 70)).toEqual({ x: -860, y: 0 });
  });
  it("maps a floor tap through the panned and zoomed scene", () => {
    expect(floorPoint(200, 560, { left: -600, top: -140, width: 1600, height: 1000 })).toEqual({ x: 50, y: 70 });
  });
  it("keeps walking destinations on the open floor", () => {
    expect(floorPoint(-20, 10, { left: 0, top: 0, width: 100, height: 100 })).toEqual({ x: 2, y: 59 });
  });
});