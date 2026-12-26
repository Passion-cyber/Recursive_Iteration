// Photos are picked up automatically from src/assets/gallery/<category>/.
// The file name becomes the caption, e.g. "DevFest Enugu 2025.jpg".
// Start a name with a number to control the order: "01 - DevFest Enugu 2025.jpg".
const files = import.meta.glob(
  "../assets/gallery/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default", query: "?url" },
);

const CATEGORIES = [
  { id: "events", label: "Tech Events" },
  { id: "talks", label: "Talks" },
  { id: "classroom", label: "Classroom" },
];

const byName = new Intl.Collator("en", { numeric: true });

export const GALLERY = CATEGORIES.flatMap(({ id, label }) =>
  Object.keys(files)
    .filter((path) => path.split("/").at(-2) === id)
    .sort(byName.compare)
    .map((path) => ({
      src: files[path],
      category: id,
      label,
      caption: path
        .split("/")
        .at(-1)
        .replace(/\.\w+$/, "")
        .replace(/^\d+\s*[-_.]\s*/, ""),
    })),
);

// Only offer filters for categories that have photos
export const GALLERY_FILTERS = CATEGORIES.filter(({ id }) =>
  GALLERY.some((photo) => photo.category === id),
);

export const HAS_GALLERY = GALLERY.length > 0;
