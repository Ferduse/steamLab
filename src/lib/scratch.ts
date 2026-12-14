// Scratch helpers that pull numbers out of a scratch link and turns that number 
// into a picture address and playable address

// pulls the project ID out of a Scratch link
export function getScratchId(value: string): string | null {
  const match = value.match(/\d{5,}/);
  return match ? match[0] : null;
}

// the thumbnail image URL for a project ID.
export function getScratchThumbnail(id: string): string {
  return `https://cdn2.scratch.mit.edu/get_image/project/${id}_480x360.png`;
}

// URL that plays a project inside an iframe
export function getScratchEmbed(id: string): string {
  return `https://scratch.mit.edu/projects/${id}/embed`;
}