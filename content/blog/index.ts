import type { Faq } from "../faqs";
import { aestheticServerLayoutIdeas } from "./aesthetic-discord-server-layout-ideas";
import { discordColoredText } from "./discord-colored-text";
import { addEmojisToDiscordServer } from "./how-to-add-emojis-to-discord-server";
import { changeDiscordTheme } from "./how-to-change-discord-theme";
import { changeNicknameOnDiscord } from "./how-to-change-nickname-on-discord";
import { makeRolesInDiscord } from "./how-to-make-roles-in-discord";
import { makeADiscordServer } from "./how-to-make-a-discord-server";
import { discordAnnouncementTemplates } from "./discord-announcement-templates";
import { discordServerBannerAndIcon } from "./discord-server-banner-and-icon";
import { discordProfileBannerAndColors } from "./discord-profile-banner-and-colors";
import { makePrivateChannelInDiscord } from "./how-to-make-a-private-channel-in-discord";
import { addStickersToDiscordServer } from "./how-to-add-stickers-to-discord-server";
import { makePollInDiscord } from "./how-to-make-a-poll-in-discord";
import { setUpAutoModInDiscord } from "./how-to-set-up-automod-in-discord";
import { createEventsInDiscord } from "./how-to-create-events-in-discord";
import { discordDisplayNameStyles } from "./discord-display-name-styles";
import { discordWelcomeMessageIdeas } from "./discord-welcome-message-ideas";
import { discordServerRulesTemplate } from "./discord-server-rules-template";
import { changeFontOnDiscord } from "./how-to-change-font-on-discord";
import { invisibleNameDiscord } from "./invisible-name-discord";
import { whatFontDoesDiscordUse } from "./what-font-does-discord-use";

export type BlogIcon = "palette" | "type" | "sparkle" | "chat";

export interface BlogPost {
  /** URL path segment under /blog. */
  slug: string;
  /** Page title and H1. */
  title: string;
  /** Shorter title tag for search results, when the H1 is long. */
  metaTitle?: string;
  /** Meta description, also used as the card summary on /blog unless `excerpt` is set. */
  description: string;
  /** Card summary on /blog when it should differ from the meta description. */
  excerpt?: string;
  /** Short line shown in small caps under the title on blog cards. */
  tagline: string;
  /** Icon on blog cards. */
  icon: BlogIcon;
  /** ISO dates (YYYY-MM-DD). */
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  /** Rendered as the post's FAQ section and FAQPage structured data. */
  faqs: readonly Faq[];
  body: React.ReactNode;
  /** Closing section shown after the FAQ. */
  outro?: React.ReactNode;
  /** Hide the "Try it now" generator box, for posts that already link to the homepage in the text. */
  hideGeneratorCta?: boolean;
}

/** Newest first. To add a post, create a file in this folder and list it here. */
export const blogPosts: readonly BlogPost[] = [
  createEventsInDiscord,
  setUpAutoModInDiscord,
  makePollInDiscord,
  addStickersToDiscordServer,
  makePrivateChannelInDiscord,
  discordProfileBannerAndColors,
  discordServerBannerAndIcon,
  discordAnnouncementTemplates,
  makeADiscordServer,
  discordDisplayNameStyles,
  discordWelcomeMessageIdeas,
  discordServerRulesTemplate,
  makeRolesInDiscord,
  aestheticServerLayoutIdeas,
  invisibleNameDiscord,
  changeDiscordTheme,
  whatFontDoesDiscordUse,
  changeNicknameOnDiscord,
  addEmojisToDiscordServer,
  discordColoredText,
  changeFontOnDiscord,
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** Topic groups for "More from the blog". A post not listed here only gets posts from other topics. */
const blogTopics: Readonly<Record<string, "server" | "profile" | "text">> = {
  "how-to-make-a-private-channel-in-discord": "server",
  "how-to-make-a-discord-server": "server",
  "discord-server-banner-and-icon": "server",
  "discord-announcement-templates": "server",
  "how-to-make-a-poll-in-discord": "server",
  "how-to-set-up-automod-in-discord": "server",
  "how-to-create-events-in-discord": "server",
  "discord-server-rules-template": "server",
  "discord-welcome-message-ideas": "server",
  "how-to-make-roles-in-discord": "server",
  "aesthetic-discord-server-layout-ideas": "server",
  "how-to-add-emojis-to-discord-server": "server",
  "how-to-add-stickers-to-discord-server": "server",
  "discord-profile-banner-and-colors": "profile",
  "discord-display-name-styles": "profile",
  "invisible-name-discord": "profile",
  "how-to-change-nickname-on-discord": "profile",
  "how-to-change-discord-theme": "profile",
  "what-font-does-discord-use": "text",
  "discord-colored-text": "text",
  "how-to-change-font-on-discord": "text",
};

/**
 * Related posts: same topic first, then the rest. Both start from the posts just after this one in the list
 * (wrapping round), so every post gets linked from somewhere, not only the newest ones.
 */
export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const index = blogPosts.findIndex((post) => post.slug === slug);
  const rotated = [...blogPosts.slice(index + 1), ...blogPosts.slice(0, Math.max(index, 0))];
  const topic = blogTopics[slug];
  const sameTopic = rotated.filter((post) => topic && blogTopics[post.slug] === topic);
  const others = rotated.filter((post) => !sameTopic.includes(post));
  return [...sameTopic, ...others].slice(0, count);
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
