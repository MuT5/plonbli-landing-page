const artwork = import.meta.glob<string>("/src/assets/story/*.{avif,webp}", {
  query: "?url", eager: true, import: "default",
});

export function storyUrl(file: string) {
  const url = artwork["/src/assets/story/" + file];
  if (!url) throw new Error("Missing story illustration: " + file);
  return url;
}

export function imageSet(stem: string, widths: number[], format: "webp" | "avif") {
  return widths.map((w) => storyUrl(stem + "-" + w + "." + format) + " " + w + "w").join(", ");
}
