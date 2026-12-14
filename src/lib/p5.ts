// p5.js helper that pulls username and sketch ID from a p5 link and turns it into
// a playable address 

export function getP5Embed(link: string): string | null {
  const match = link.match(/editor\.p5js\.org\/([^/]+)\/(?:sketches|full)\/([\w-]+)/);
  if (!match) return null;
  const [, user, id] = match;
  return `https://editor.p5js.org/${user}/full/${id}`;
}