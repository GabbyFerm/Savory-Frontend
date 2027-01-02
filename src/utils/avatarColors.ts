/** The colors a user can choose for their avatar. The names are in the language files, for screen readers */
export const AVATAR_COLORS = [
  { value: "#FF6B6B", name: "coral" },
  { value: "#4ECDC4", name: "turquoise" },
  { value: "#45B7D1", name: "blue" },
  { value: "#FFA07A", name: "salmon" },
  { value: "#98D8C8", name: "mint" },
  { value: "#F7DC6F", name: "yellow" },
  { value: "#BB8FCE", name: "lavender" },
  { value: "#85C1E2", name: "lightBlue" },
  { value: "#F8B500", name: "orange" },
  { value: "#6C5CE7", name: "purple" },
  { value: "#00B894", name: "green" },
  { value: "#FD79A8", name: "pink" },
] as const;

export const getRandomAvatarColor = (): string =>
  AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)].value;

/** How bright a color is, from 0 (black) to 1 (white). This is the formula from WCAG */
const getLuminance = (hexColor: string) => {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hexColor.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** Above this brightness, black text has better contrast than white text */
const BLACK_TEXT_LIMIT = 0.179;

/** Black or white initials, whichever is easier to read on the avatar color */
export const getInitialsColor = (avatarColor: string) =>
  getLuminance(avatarColor) > BLACK_TEXT_LIMIT ? "#000000" : "#FFFFFF";
