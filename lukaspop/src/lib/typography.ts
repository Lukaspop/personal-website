/** Czech one-letter prepositions and conjunctions must not end a line. */
export const nbsp = (text: string) =>
  text.replace(/(?<=^|[\s(\u201E])([aiouksvz])\s+/gi, "$1\u00A0");
