// Turns a chapter written in plain text into the blocks the reader renders.
//
// Markup (one line = one paragraph; blank lines are ignored):
//   == night | == day | == stretch     start a scene (stretch = the alley-darkening section)
//   == cut CUT TO BLACK                black screen divider
//   @ 11:50 PM | 7-Eleven              time stamp (optional subtitle after |)
//   ! THUD!    !sm Ding!    !eye SHNK! sound effect (big / small / red)
//   + text     extra pause after the line
//   * text     red glow       ~ text    whispered / italic
//   [art: label]   [card: label | title | body]   [end: text]
//   [choices: title | label => result | label => result]

// Straight quotes and "..." become proper typographic characters.
const smart = (s) =>
  s
    .replace(/\.\.\./g, "…")
    .replace(/(^|[\s(\[—])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/'/g, "’");

function block(line) {
  const m = line.match(/^\[(\w+):\s*(.*)\]$/);
  if (m) {
    const parts = m[2].split("|").map((s) => smart(s.trim()));
    if (m[1] === "art") return { t: "art", label: parts[0] };
    if (m[1] === "card") return { t: "card", label: parts[0], title: parts[1], body: parts[2] };
    if (m[1] === "end") return { t: "end", text: parts[0] };
    if (m[1] === "choices") {
      return {
        t: "choices",
        title: parts[0],
        options: parts.slice(1).map((o) => {
          const [label, result] = o.split("=>").map((x) => x.trim());
          return { label, result };
        }),
      };
    }
  }
  if (line.startsWith("@")) {
    const [text, sub] = line.slice(1).split("|").map((s) => smart(s.trim()));
    return { t: "stamp", text, sub };
  }
  const s = line.match(/^!(sm|eye)?\s+(.*)$/);
  if (s) return { t: "sfx", text: smart(s[2]), cls: s[1] };
  const c = line.match(/^([+*~])\s+(.*)$/);
  if (c) return { t: "p", text: smart(c[2]), cls: { "+": "gap", "*": "glow", "~": "whisper" }[c[1]] };
  return { t: "p", text: smart(line) };
}

export default function parseChapter(source, meta) {
  const sections = [];
  let cur = null;
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("==")) {
      const [kind, ...rest] = line.slice(2).trim().split(/\s+/);
      if (kind === "cut") {
        sections.push({ type: "cut", text: rest.join(" ") });
        cur = null;
      } else {
        cur = kind === "stretch" ? { type: "stretch", blocks: [] } : { type: "scene", mood: kind, blocks: [] };
        sections.push(cur);
      }
      continue;
    }
    if (cur) cur.blocks.push(block(line));
  }
  return { ...meta, sections };
}
