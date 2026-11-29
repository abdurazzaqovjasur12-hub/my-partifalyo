// Every image in /img, processed by Vite (hashed + correct base path, so it
// also works on GitHub Pages). Lets data files refer to images by file name.
const images = import.meta.glob("../../img/*.{jpg,jpeg,png,webp,avif,gif,svg}", {
  eager: true,
  import: "default",
});

/** "underwater-world.jpg" → built URL, or null if missing */
export function resolveImage(fileName) {
  if (!fileName) return null;
  const url = images[`../../img/${fileName}`];
  if (!url && import.meta.env.DEV) {
    console.warn(`[images] "${fileName}" was not found in the /img folder.`);
  }
  return url ?? null;
}
