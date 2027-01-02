import type { Translations } from "./en";

/** All Swedish texts, in the same order as the English ones */
const sv: Translations = {
  common: {
    close: "Stäng",
    loading: "Laddar...",
  },
  language: {
    switchTo: "English",
  },
  layout: {
    skipToContent: "Hoppa till innehållet",
    tagline: "Savory, din egen receptsamling",
    builtBy: "Byggd av Gabriella Frank Ferm",
  },
  menu: {
    menu: "Meny",
    closeMenu: "Stäng menyn",
    dashboard: "Översikt",
    newRecipe: "Nytt recept",
    myRecipes: "Mina recept",
    myProfile: "Min profil",
    logOut: "Logga ut",
  },
  landing: {
    tabTitle: "Din egen receptsamling",
    title: "Din egen kokbok, alltid med dig",
    intro:
      "Spara dina favoritrecept med bilder, ingredienser och steg, och hitta dem igen när det är dags att laga mat.",
    allInOnePlace: {
      title: "Allt på ett ställe",
      text: "Mormors hemliga pasta och rätten du hittade förra veckan, i samma bok.",
    },
    easyToFind: {
      title: "Lätt att hitta",
      text: "Sök på titel, eller på en ingrediens som du har hemma.",
    },
    seeHowYouCook: {
      title: "Se hur du lagar mat",
      text: "Hur många recept du har, och hur lång tid de brukar ta.",
    },
  },
  auth: {
    logIn: "Logga in",
    signUp: "Skapa konto",
    email: "E-post",
    emailPlaceholder: "din@epost.se",
    password: "Lösenord",
    showPassword: "Visa lösenordet",
    hidePassword: "Dölj lösenordet",
    emailRequired: "Fyll i din e-postadress",
    passwordRequired: "Fyll i ditt lösenord",
    login: {
      title: "Välkommen tillbaka",
      subtitle: "Logga in för att se dina recept",
      passwordPlaceholder: "Skriv ditt lösenord",
      busy: "Loggar in...",
      noAccount: "Har du inget konto?",
      success: "Välkommen tillbaka, {{userName}}!",
      failed: "Det gick inte att logga in. Försök igen.",
    },
    register: {
      title: "Välkommen till Savory",
      subtitle: "Skapa ditt konto och börja laga mat",
      userName: "Användarnamn",
      userNamePlaceholder: "Välj ett användarnamn",
      userNameTooShort: "Användarnamnet måste ha minst 3 tecken",
      passwordPlaceholder: "Minst 6 tecken",
      passwordTooShort: "Lösenordet måste ha minst 6 tecken",
      repeatPassword: "Upprepa lösenordet",
      repeatPasswordPlaceholder: "Skriv lösenordet igen",
      passwordsDiffer: "Lösenorden är inte lika",
      chooseColor: "Välj din färg",
      busy: "Skapar konto...",
      hasAccount: "Har du redan ett konto?",
      success: "Välkommen till Savory, {{userName}}!",
      failed: "Det gick inte att skapa kontot. Försök igen.",
    },
    loggedOut: "Du är utloggad",
    sessionEnded: "Du har blivit utloggad",
    sessionExpired: "Du har varit inloggad för länge. Logga in igen.",
    loggedOutInOtherTab: "Du har loggats ut i en annan flik",
    accountDeleted: "Ditt konto är borttaget",
    deleteAccountFailed: "Det gick inte att ta bort kontot",
  },
  avatarColors: {
    coral: "Korall",
    turquoise: "Turkos",
    blue: "Blå",
    salmon: "Laxrosa",
    mint: "Mint",
    yellow: "Gul",
    lavender: "Lavendel",
    lightBlue: "Ljusblå",
    orange: "Orange",
    purple: "Lila",
    green: "Grön",
    pink: "Rosa",
  },
  api: {
    wakingUp: "Savory vaknar efter en lugn stund. Det kan ta upp till en minut.",
    noConnection:
      "Det gick inte att nå Savory. Kontrollera din internetanslutning och försök igen.",
    unknownError: "Något gick fel",
  },
};

export default sv;
