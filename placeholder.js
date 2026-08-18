// ============================================================================
// PLACEHOLDER IMAGES
// ----------------------------------------------------------------------------
// No restaurant photographs were supplied, so every image on this site is a
// generated placeholder (via placehold.co) labeled with the dish/section name.
// This keeps the project free of copyright risk and makes it obvious what
// needs a real photo.
//
// TO REPLACE WITH REAL PHOTOS:
//   1. Add your photo to src/assets/images/ (e.g. fish-thali.jpg)
//   2. Import it at the top of the file that uses it:
//        import fishThali from "../assets/images/fish-thali.jpg"
//   3. Use `fishThali` in place of the placeholder() call below.
// That's it — no other code changes needed.
// ============================================================================

const PALETTE = ["7A1F2B", "D98E2B", "3F5B3A", "5C1620"];

export function placeholder(label, { w = 800, h = 600, tone = 0 } = {}) {
  const bg = PALETTE[tone % PALETTE.length];
  const text = encodeURIComponent(label);
  return `https://placehold.co/${w}x${h}/${bg}/F7EFE1?font=poppins&text=${text}`;
}
