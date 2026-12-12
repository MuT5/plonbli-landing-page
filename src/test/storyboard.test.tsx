import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import HowItWorksSection from "@/components/landing/HowItWorksSection";
import { storyUrl } from "@/content/heroArtwork";
import { getAmbientStoryScene, storyScenes } from "@/content/storyScenes";
import { atlasScrollState } from "@/lib/atlas-scroll";

describe("atlas storyboard", () => {
  afterEach(() => vi.restoreAllMocks());

  it("keeps one decorative route on the photo stage and a responsive alternative for every step", () => {
    const { container } = render(<HowItWorksSection />);
    const stage = screen.getByTestId("storyboard-visual");
    expect(stage).toContainElement(screen.getByTestId("atlas-route"));
    expect(stage).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll("li[data-story-step]")).toHaveLength(3);
    for (const scene of storyScenes) {
      const staticFrame = container.querySelector(`[data-static-scene="${scene.id}"]`)!;
      expect(staticFrame.querySelector("img")).toHaveAttribute("alt", scene.alt);
      expect(staticFrame.querySelector("source")).toHaveAttribute("type", "image/avif");
      expect(stage.querySelector(`[data-storyboard-scene="${scene.id}"] img`)).toHaveAttribute("alt", "");
    }
  });

  it("supports a separate static photo per card when motion is reduced", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      ...original(query), matches: query.includes("prefers-reduced-motion"),
    }));
    render(<HowItWorksSection />);
    expect(screen.getByTestId("storyboard-visual").closest("[data-storyboard-motion]")).toHaveAttribute("data-storyboard-motion", "static");
  });

  it("pairs each orchard step with its own artwork distinct from the ambient backdrop", () => {
    const { container } = render(<HowItWorksSection />);
    for (const [id, step, background] of [
      ["discovery", "mapa", "koszyk"],
      ["offer", "skrzynka", "furtka"],
      ["contact", "sad", "chleb"],
    ] as const) {
      const mobile = storyUrl(`${step}-640.webp`);
      const still = container.querySelector(`[data-static-scene="${id}"]`)!;
      expect(container.querySelector(`[data-storyboard-scene="${id}"] img`)).toHaveAttribute("src", mobile);
      expect(still.querySelector("img")).toHaveAttribute("src", mobile);
      expect(still.querySelector("img")).toHaveAttribute("srcset", `${mobile} 640w, ${storyUrl(`${step}-960.webp`)} 960w`);
      expect(still.querySelector("source")).toHaveAttribute("srcset", `${storyUrl(`${step}-640.avif`)} 640w, ${storyUrl(`${step}-960.avif`)} 960w`);
      expect(getAmbientStoryScene(id).mobileSrc).toBe(`${background}-640.webp`);
      expect(getAmbientStoryScene(id).desktopSrc).toBe(`${background}-1440.webp`);
    }
    expect(container.querySelector('[data-static-scene="discovery"] img')).toHaveAttribute("alt", expect.stringContaining("na telefonie"));
  });

  it("keeps the first photo until its caption slides behind it, even with two visible steps", () => {
    const state = (top: number) => atlasScrollState([
      { top, height: 200 }, { top: top + 90 + 200, height: 160 }, { top: top + 540, height: 180 },
    ], 340, "outgoing");
    expect(state(372).photos).toEqual([1, 0, 0]);
    expect(state(340).photos).toEqual([1, 0, 0]);
    expect(state(240).photos).toEqual([0.5, 0.5, 0]);
    expect(state(140).photos).toEqual([0, 1, 0]);
    expect(state(290).photos).toEqual([0.75, 0.25, 0]);
  });

  it("keeps the final mobile frame as the photo and last caption scroll away together", () => {
    const state = (top: number) => atlasScrollState([
      { top: top - 290, height: 200 }, { top, height: 160 }, { top: top + 250, height: 190 },
    ], Math.min(340, top + 250 - 32), "outgoing");
    expect(state(260)).toEqual({ photos: [0, 0.5, 0.5], progress: 0.75 });
    expect(state(180)).toEqual({ photos: [0, 0, 1], progress: 1 });
    expect(state(-160)).toEqual({ photos: [0, 0, 1], progress: 1 });
  });

  it("follows the entering desktop card in either direction", () => {
    const state = (secondTop: number) => atlasScrollState([
      { top: -300, height: 200 }, { top: secondTop, height: 200 }, { top: 1400, height: 300 },
    ], 800, "incoming");
    expect(state(800).photos).toEqual([1, 0, 0]);
    expect(state(700).photos).toEqual([0.5, 0.5, 0]);
    expect(state(600).photos).toEqual([0, 1, 0]);
    expect(state(750).photos).toEqual([0.75, 0.25, 0]);
  });

  it("completes the desktop transition at the bottom of a wrapped caption", () => {
    const state = (top: number) => atlasScrollState([
      { top: -600, height: 100 }, { top: -120, height: 200 }, { top, height: 320 },
    ], 800, "incoming");
    expect(state(480)).toEqual({ photos: [0, 0, 1], progress: 1 });
    expect(state(640)).toEqual({ photos: [0, 0.5, 0.5], progress: 0.75 });
    expect(state(800)).toEqual({ photos: [0, 1, 0], progress: 0.5 });
  });
});
