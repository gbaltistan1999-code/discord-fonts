import { localePath, prefixedLocales } from "@/lib/i18n";

/**
 * Content images shown on each page, for /image-sitemap.xml. Keys are URL paths.
 * When you add an image to a page, list it here too (lib/page-images.test.ts checks this).
 */
const timestampImages = [
  "/discord-timestamp-example.svg",
  "/discord-timestamp-generator-steps.svg",
  "/discord-timestamp-formats.svg",
  "/discord-timestamp-time-zones.svg",
];

export const pageImages: Readonly<Record<string, readonly string[]>> = {
  "/": [
    "/home/discord-font-styles.webp",
    "/home/how-to-use-discord-font-generator.webp",
    "/home/fancy-name-on-discord.webp",
  ],
  // Translated homepages still use the language-neutral SVG.
  ...Object.fromEntries(prefixedLocales.map((l) => [localePath(l, "/"), ["/discord-fonts-examples.svg"]])),
  "/discord-timestamp-generator": timestampImages,
  ...Object.fromEntries(
    prefixedLocales.map((l) => [localePath(l, "/discord-timestamp-generator"), timestampImages]),
  ),
  "/blog/discord-announcement-templates": ["/blog/discord-announcement-templates.webp"],
  "/blog/how-to-create-events-in-discord": ["/blog/how-to-create-events-in-discord.webp"],
  "/blog/how-to-set-up-automod-in-discord": ["/blog/how-to-set-up-automod-in-discord.webp"],
  "/blog/how-to-make-a-poll-in-discord": ["/blog/how-to-make-a-poll-in-discord.webp"],
  "/blog/how-to-add-stickers-to-discord-server": ["/blog/how-to-add-stickers-to-discord-server.webp"],
  "/blog/how-to-make-a-private-channel-in-discord": ["/blog/how-to-make-a-private-channel-in-discord.webp"],
  "/blog/discord-profile-banner-and-colors": ["/blog/discord-profile-banner-and-colors.webp"],
  "/blog/discord-server-banner-and-icon": ["/blog/discord-server-banner-and-icon.webp"],
  "/blog/how-to-make-a-discord-server": ["/blog/how-to-make-a-discord-server.webp"],
  "/blog/how-to-add-emojis-to-discord-server": ["/blog/how-to-add-emojis-to-discord-server.webp"],
  "/blog/how-to-change-font-on-discord": ["/blog/how-to-change-font-on-discord.webp"],
  "/blog/discord-display-name-styles": ["/blog/discord-display-name-styles.webp"],
  "/blog/discord-welcome-message-ideas": ["/blog/discord-welcome-message-ideas.webp"],
  "/blog/discord-server-rules-template": ["/blog/discord-server-rules-template.webp"],
  "/blog/how-to-make-roles-in-discord": ["/blog/how-to-make-roles-in-discord.webp"],
  "/blog/aesthetic-discord-server-layout-ideas": ["/blog/aesthetic-discord-server-layout-ideas.webp"],
  "/blog/invisible-name-discord": ["/blog/invisible-name-discord.webp"],
  "/blog/how-to-change-discord-theme": [
    "/blog/how-to-change-discord-theme.webp",
    "/blog/discord-themes-light-ash-dark-onyx.webp",
    "/blog/discord-nitro-custom-theme-colors.webp",
  ],
  "/blog/discord-colored-text": ["/blog/discord-colored-text-examples.webp"],
  "/blog/how-to-change-nickname-on-discord": [
    "/blog/how-to-change-nickname-on-discord.webp",
    "/blog/discord-nickname-desktop-menu.webp",
    "/blog/discord-nickname-desktop-field.webp",
    "/blog/discord-nickname-mobile.webp",
    "/blog/discord-nickname-nick-command.webp",
    "/blog/discord-nickname-role-permissions.webp",
    "/blog/discord-nickname-fancy-font.webp",
  ],
  "/blog/what-font-does-discord-use": [
    "/blog/what-font-does-discord-use.webp",
    "/blog/discord-whitney-vs-gg-sans.webp",
    "/blog/discord-font-alternatives.webp",
  ],
};
