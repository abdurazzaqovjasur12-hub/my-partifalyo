import { siGithub, siTelegram } from "simple-icons";
import { buildComposeLink } from "../services/contactService.js";

/**
 * CONTACT DETAILS — fill these in with your real information.
 * Used by the Contact section and the footer. Empty values are shown as
 * "Coming soon" (contact cards) or as unavailable icons (footer) and are not clickable.
 *
 *   email     e.g. "name@example.com"           → Gmail compose link
 *   github    GitHub username, e.g. "octocat"   → https://github.com/octocat
 *   telegram  Telegram username without "@"     → https://t.me/<username>
 *   location  free text, e.g. "City, Country"   → opens Google Maps
 */
export const contactDetails = {
  email: "abdurazzaqovjasur12@gmail.com",
  github: "abdurazzaqovjasur12-hub",
  telegram: "VoidCode_12",
  location: "Toshkent, O'zbekiston",
};

// ---------------------------------------------------------------------------
// Derived links — no need to edit below this line
// ---------------------------------------------------------------------------
const brand = (icon) => ({ path: icon.path, viewBox: "0 0 24 24" });
const { email, github, telegram, location } = contactDetails;

/** id → { labelKey, value, href, external, icon } — labels are translated in the UI */
export const contactLinks = {
  // Gmail web compose (mailto: does nothing on computers without a configured email app)
  email: { labelKey: "contact.cards.email", value: email, href: email && buildComposeLink(email), external: true, icon: "mail" },
  github: {
    labelKey: "contact.cards.github",
    value: github && `@${github}`,
    href: github && `https://github.com/${github}`,
    external: true,
    icon: brand(siGithub),
  },
  telegram: {
    labelKey: "contact.cards.telegram",
    value: telegram && `@${telegram}`,
    href: telegram && `https://t.me/${telegram}`,
    external: true,
    icon: brand(siTelegram),
  },
  // Opens the place on Google Maps in a new tab
  location: {
    labelKey: "contact.cards.location",
    value: location,
    href: location && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
    external: true,
    icon: "pin",
  },
};
