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

/** The only avatar color that is so dark that white initials are easier to read on it */
const DARK_AVATAR_COLOR = "#6C5CE7";

/** The color for the initials, chosen so that they are easy to read on the avatar color */
export const getInitialsColor = (avatarColor: string) =>
  avatarColor.toUpperCase() === DARK_AVATAR_COLOR ? "#FFFFFF" : "#1E1E2E";
