/** The colors a user can choose for their avatar */
export const AVATAR_COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#FFA07A",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E2",
  "#F8B500",
  "#6C5CE7",
  "#00B894",
  "#FD79A8",
];

export const getRandomAvatarColor = () =>
  AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

/** The only avatar color that is so dark that white initials are easier to read on it */
const DARK_AVATAR_COLOR = "#6C5CE7";

/** The color for the initials, chosen so that they are easy to read on the avatar color */
export const getInitialsColor = (avatarColor: string) =>
  avatarColor.toUpperCase() === DARK_AVATAR_COLOR ? "#FFFFFF" : "#1E1E2E";
