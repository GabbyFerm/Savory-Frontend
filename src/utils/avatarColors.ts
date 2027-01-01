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

/** The only avatar color that is so dark that white initials are easier to read on it */
const DARK_AVATAR_COLOR = "#6C5CE7";

/** The color for the initials, chosen so that they are easy to read on the avatar color */
export const getInitialsColor = (avatarColor: string) =>
  avatarColor.toUpperCase() === DARK_AVATAR_COLOR ? "#FFFFFF" : "#1E1E2E";
