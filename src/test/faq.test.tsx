import { fireEvent, render, screen } from "@testing-library/react";
import { MotionConfig } from "framer-motion";
import { describe, expect, it } from "vitest";

import FaqSection from "@/components/landing/FaqSection";

describe("FAQ accordion", () => {
  it("exposes an accessible answer and toggles its expanded state", () => {
    render(
      <MotionConfig reducedMotion="always">
        <FaqSection />
      </MotionConfig>,
    );

    const name = /^Czy korzystanie z\s+Od\s+Swoich\.pl będzie bezpłatne\?$/;
    const question = screen.getByRole("button", { name });

    expect(question).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(question);

    expect(question).toHaveAttribute("aria-expanded", "true");
    const answer = screen.getByRole("region", { name });

    expect(answer).toHaveTextContent("Korzystanie z mapy, założenie profilu gospodarstwa i dodawanie ofert będą bezpłatne.");
    expect(question).toHaveAttribute("aria-controls", answer.id);
    expect(answer).toHaveAttribute("aria-hidden", "false");

    fireEvent.click(question);

    expect(question).toHaveAttribute("aria-expanded", "false");
    expect(answer).toHaveAttribute("aria-hidden", "true");
  });
});
