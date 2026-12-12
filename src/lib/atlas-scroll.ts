interface CardBounds {
  top: number;
  height: number;
}

const unit = (value: number) => Math.max(0, Math.min(1, value));

/** Mobile can show multiple captions at once, so blend only as the outgoing
 * caption passes under the photo. Desktop follows the incoming caption. */
export function atlasScrollState(
  cards: CardBounds[],
  line: number,
  trigger: "outgoing" | "incoming",
) {
  const drivers = trigger === "outgoing" ? cards.slice(0, -1) : cards.slice(1);
  const transitions = drivers.map(({ top, height }) => unit((line - top) / Math.max(1, height)));
  return {
    progress: transitions.length ? transitions.reduce((a, b) => a + b, 0) / transitions.length : 0,
    photos: cards.map((_, i) => (transitions[i - 1] ?? 1) - (transitions[i] ?? 0)),
  };
}
