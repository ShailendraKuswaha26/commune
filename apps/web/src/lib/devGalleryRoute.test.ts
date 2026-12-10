import { describe, expect, it } from "vitest";
import { getDevGalleryRoute } from "./devGalleryRoute";

describe("getDevGalleryRoute", () => {
  it("registers the gallery route in development", () => {
    expect(getDevGalleryRoute(true)).toEqual({ path: "/dev/gallery" });
  });

  it("does not register the gallery route in production", () => {
    expect(getDevGalleryRoute(false)).toBeNull();
  });
});
