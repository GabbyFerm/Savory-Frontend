/** All English texts, grouped by where they are shown. {{...}} is filled in by the code */
const en = {
  common: {
    close: "Close",
    loading: "Loading...",
  },
  language: {
    // The name of the other language, in that language, so that people who need it can find it
    switchTo: "Svenska",
  },
  layout: {
    skipToContent: "Skip to content",
    tagline: "Savory, your personal recipe manager",
    builtBy: "Built by Gabriella Frank Ferm",
  },
  menu: {
    menu: "Menu",
    closeMenu: "Close menu",
    dashboard: "Dashboard",
    newRecipe: "New recipe",
    myRecipes: "My recipes",
    myProfile: "My profile",
    logOut: "Log out",
  },
  landing: {
    tabTitle: "Your personal recipe manager",
    title: "Your own cookbook, always with you",
    intro:
      "Save your favorite recipes with photos, ingredients and steps, and find them again when it is time to cook.",
    allInOnePlace: {
      title: "All in one place",
      text: "Grandma's secret pasta and the dish you found last week, in the same book.",
    },
    easyToFind: {
      title: "Easy to find",
      text: "Search by title, or by an ingredient you have at home.",
    },
    seeHowYouCook: {
      title: "See how you cook",
      text: "How many recipes you have, and how long they usually take.",
    },
  },
  auth: {
    logIn: "Log in",
    signUp: "Sign up",
    email: "Email",
    emailPlaceholder: "your@email.com",
    password: "Password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    emailRequired: "Email is required",
    passwordRequired: "Password is required",
    login: {
      title: "Welcome back",
      subtitle: "Log in to see your recipes",
      passwordPlaceholder: "Enter your password",
      busy: "Logging in...",
      noAccount: "Don't have an account?",
      success: "Welcome back, {{userName}}!",
      failed: "Login failed. Please try again.",
    },
    register: {
      title: "Join Savory",
      subtitle: "Create your account and start cooking",
      userName: "Username",
      userNamePlaceholder: "Choose a username",
      userNameTooShort: "Username must be at least 3 characters",
      passwordPlaceholder: "Min. 6 characters",
      passwordTooShort: "Password must be at least 6 characters",
      repeatPassword: "Repeat password",
      repeatPasswordPlaceholder: "Re-enter your password",
      passwordsDiffer: "Passwords do not match",
      chooseColor: "Choose your color",
      busy: "Creating account...",
      hasAccount: "Already have an account?",
      success: "Welcome to Savory, {{userName}}!",
      failed: "Registration failed. Please try again.",
    },
    loggedOut: "Logged out successfully",
    sessionEnded: "You have been logged out",
    sessionExpired: "Your session has expired. Please log in again.",
    loggedOutInOtherTab: "You have been logged out in another tab",
    accountDeleted: "Your account has been deleted",
    deleteAccountFailed: "Failed to delete account",
  },
  avatarColors: {
    coral: "Coral",
    turquoise: "Turquoise",
    blue: "Blue",
    salmon: "Salmon",
    mint: "Mint",
    yellow: "Yellow",
    lavender: "Lavender",
    lightBlue: "Light blue",
    orange: "Orange",
    purple: "Purple",
    green: "Green",
    pink: "Pink",
  },
  api: {
    wakingUp: "Savory is waking up after a quiet period. This can take up to a minute.",
    noConnection: "Could not reach Savory. Check your internet connection and try again.",
    unknownError: "An error occurred",
  },
};

export default en;

/** The same texts must exist in every language, so TypeScript finds the ones that are missing */
export type Translations = typeof en;
