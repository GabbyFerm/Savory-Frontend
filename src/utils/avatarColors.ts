/** The colors a user can choose for their avatar. Screen readers read the name */
export const AVATAR_COLORS = [
  { value: "#FF6B6B", name: "Coral" },
  { value: "#4ECDC4", name: "Turquoise" },
  { value: "#45B7D1", name: "Blue" },
  { value: "#FFA07A", name: "Salmon" },
  { value: "#98D8C8", name: "Mint" },
  { value: "#F7DC6F", name: "Yellow" },
  { value: "#BB8FCE", name: "Lavender" },
  { value: "#85C1E2", name: "Light blue" },
  { value: "#F8B500", name: "Orange" },
  { value: "#6C5CE7", name: "Purple" },
  { value: "#00B894", name: "Green" },
  { value: "#FD79A8", name: "Pink" },
];

export const getRandomAvatarColor = () =>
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
