import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { CopyChipRow } from "@/components/ServerLayouts";
import { convert } from "@/lib/fonts";
import type { BlogPost } from ".";

/** Image, recommended size, aspect ratio, where it shows, what it needs. */
const sizeRows = [
  ["Server icon", "512 × 512 px", "1:1", "Server list, invites, Discover", "Free (animated GIF: Level 1)"],
  ["Server banner", "960 × 540 px", "16:9", "Top of the channel list", "Level 2 (animated: Level 3)"],
  ["Invite background", "1920 × 1080 px", "16:9", "Behind your invite link page", "Level 1"],
  ["Discovery splash", "1920 × 1080 px", "16:9", "Your Server Discovery listing", "Community + Discovery"],
] as const;

/** Server Boost levels. */
const boostRows = [
  ["Level 1", "2 boosts", "Animated icon, invite background"],
  ["Level 2", "7 boosts", "Server banner"],
  ["Level 3", "14 boosts", "Animated banner, custom invite link"],
] as const;

const bannerTitles = [
  convert("bold-serif", "Night Owls"),
  convert("bold-script", "Night Owls"),
  convert("small-caps", "Night Owls"),
  convert("double-struck", "Night Owls"),
];

export const discordServerBannerAndIcon: BlogPost = {
  slug: "discord-server-banner-and-icon",
  title: "Discord Server Banner and Icon: Sizes and How to Set Them Up",
  metaTitle: "Discord Server Banner & Icon Size Guide (2026)",
  description:
    "The right Discord server icon and banner sizes, which boost level you need, and how to upload them on PC and mobile. Plus design tips and a free banner alternative.",
  tagline: "Sizes, boost levels & setup",
  icon: "palette",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  readingMinutes: 6,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "What size should a Discord server icon be?",
      answer:
        "Use a square image of at least 512 × 512 pixels. Discord shows it as a circle, so keep the important part in the middle. PNG, JPG and GIF all work, but an animated GIF icon needs Boost Level 1.",
    },
    {
      question: "What size is a Discord server banner?",
      answer:
        "Use 960 × 540 pixels (16:9). The banner shows at the top of the channel list, where it appears quite small, so use bold shapes and large text.",
    },
    {
      question: "Why can't I add a server banner?",
      answer:
        "The server banner unlocks at Boost Level 2, which needs 7 Server Boosts. You also need the Manage Server permission. Until then, you can post a banner image in your #welcome channel instead.",
    },
    {
      question: "Can I use a GIF as my server icon or banner?",
      answer:
        "Yes, with boosts. An animated icon needs Boost Level 1, and an animated banner needs Boost Level 3.",
    },
    {
      question: "Is the server banner the same as my profile banner?",
      answer:
        "No. The server banner sits at the top of a server's channel list and is set by the server's admins. Your profile banner is on your personal profile and needs Nitro.",
      answerContent: (
        <>
          No. The server banner sits at the top of a server&apos;s channel list and is set by the
          server&apos;s admins. Your profile banner is on your personal profile and needs Nitro. See{" "}
          <Link href="/blog/discord-profile-banner-and-colors">
            how to change your Discord profile banner
          </Link>
          .
        </>
      ),
    },
    {
      question: "Why does my server icon look blurry?",
      answer:
        "The image is probably too small. Upload at least 512 × 512 pixels, avoid tiny text, and use PNG for logos and flat designs so they stay sharp.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/discord-server-banner-and-icon.webp"
        alt="Discord Server Profile settings with a 512 by 512 server icon and a 960 by 540 night-sky server banner at Boost Level 2, next to the banner showing at the top of the Night Owls channel list"
        href="/"
        label="Discord Font Generator"
        priority
      />

      <p>
        Your server icon and banner are the first things people see, in invites, in the server list and at the
        top of your channels. A blurry icon or a badly cropped banner makes even a great server look
        unfinished.
      </p>
      <p>
        This guide gives you the right sizes for every Discord server image, explains which ones need Server
        Boosts, and shows you how to upload them on desktop and mobile.
      </p>

      <h2 id="sizes">Discord Server Image Sizes</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Image</th>
              <th scope="col">Recommended size</th>
              <th scope="col">Ratio</th>
              <th scope="col">Where it shows</th>
              <th scope="col">Needs</th>
            </tr>
          </thead>
          <tbody>
            {sizeRows.map(([image, size, ratio, where, needs]) => (
              <tr key={image}>
                <td>
                  <strong>{image}</strong>
                </td>
                <td>{size}</td>
                <td>{ratio}</td>
                <td>{where}</td>
                <td>{needs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Discord accepts PNG, JPG and GIF. Bigger images are scaled down, so starting larger is fine, as long
        as you keep the same shape (ratio).
      </p>

      <h2 id="boosts">Which Boost Level Do You Need?</h2>
      <p>
        The icon is free for every server. The other images unlock as your server gets{" "}
        <strong>Server Boosts</strong> from members with Nitro:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Level</th>
              <th scope="col">Boosts needed</th>
              <th scope="col">Image perks</th>
            </tr>
          </thead>
          <tbody>
            {boostRows.map(([level, boosts, perks]) => (
              <tr key={level}>
                <td>
                  <strong>{level}</strong>
                </td>
                <td>{boosts}</td>
                <td>{perks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        You can see your server&apos;s current level and boost count in the server menu under{" "}
        <strong>Server Boost</strong>.
      </p>

      <h2 id="icon">How to Change Your Discord Server Icon</h2>
      <h3>On desktop and browser</h3>
      <ol>
        <li>
          Click your server name at the top left and open <strong>Server Settings</strong>.
        </li>
        <li>
          On the first page (<strong>Overview</strong>, or <strong>Server Profile</strong> in newer versions),
          click the current icon or <strong>Upload Image</strong>.
        </li>
        <li>Choose your image, adjust the crop and click Apply.</li>
        <li>
          Click <strong>Save Changes</strong>.
        </li>
      </ol>
      <h3>On mobile (iPhone and Android)</h3>
      <ol>
        <li>Open the server and tap the server name at the top.</li>
        <li>
          Tap <strong>Settings</strong>, then <strong>Overview</strong> (or <strong>Server Profile</strong>).
        </li>
        <li>Tap the icon, pick an image from your phone and crop it.</li>
        <li>
          Tap <strong>Save</strong>.
        </li>
      </ol>
      <p>
        You need to be the owner or have the <strong>Manage Server</strong> permission to change server
        images.
      </p>

      <h2 id="banner">How to Add a Discord Server Banner</h2>
      <p>Once your server reaches Boost Level 2:</p>
      <ol>
        <li>
          Open <strong>Server Settings</strong> and go to the same page as the icon.
        </li>
        <li>
          Find <strong>Server Banner Background</strong> and click <strong>Upload Background</strong>.
        </li>
        <li>Pick a 960 × 540 image and adjust the crop.</li>
        <li>
          Click <strong>Save Changes</strong>. The banner now shows at the top of your channel list.
        </li>
      </ol>
      <p>
        The <strong>invite background</strong> (Level 1) is set from the same settings page. It shows behind
        your server&apos;s name when someone opens your invite link in a browser.
      </p>

      <h2 id="design">Design Tips for Icons and Banners</h2>
      <h3>Server icon</h3>
      <ul>
        <li>
          <strong>Design for a circle.</strong> The corners get cut off, so center your logo or character.
        </li>
        <li>
          <strong>Skip small text.</strong> Icons often show at about 48 pixels wide. One or two letters is
          the most that stays readable.
        </li>
        <li>
          <strong>Use strong contrast.</strong> Check that your icon stands out on both dark and light themes.
        </li>
      </ul>
      <h3>Server banner</h3>
      <ul>
        <li>
          <strong>Think small.</strong> The banner appears in a narrow channel list, so big shapes and a short
          title work better than detailed art.
        </li>
        <li>
          <strong>Keep the bottom calm.</strong> Your server name sits on top of the banner, so avoid busy
          detail behind it.
        </li>
        <li>
          <strong>Match your theme.</strong> Use the same colors as your roles and channel style. Our{" "}
          <Link href="/blog/aesthetic-discord-server-layout-ideas">aesthetic server layout ideas</Link>{" "}
          include color palettes for each theme.
        </li>
      </ul>
      <p>
        Free design tools like Canva or Photopea have 16:9 and square templates, so you can start at the right
        size. Want a fancy font in your banner or server name? Tap one to copy, or make your own with the{" "}
        <Link href="/">Discord font generator</Link>:
      </p>
      <CopyChipRow items={bannerTitles} />

      <h2 id="free-alternative">No Boosts Yet? A Free Banner Alternative</h2>
      <p>
        You don&apos;t need Level 2 to give your server a banner feel. Post your banner image as the first
        message in <code>#welcome</code>, then add your welcome text below it. New members see it straight
        away, and it costs nothing. Grab a message to go with it from our{" "}
        <Link href="/blog/discord-welcome-message-ideas">Discord welcome message ideas</Link>, or make a text
        banner with the <Link href="/discord-big-text">Discord big text generator</Link>.
      </p>

      <h2 id="fixes">Common Problems and Fixes</h2>
      <ul>
        <li>
          <strong>No banner option:</strong> your server is below Boost Level 2, or you don&apos;t have the
          Manage Server permission.
        </li>
        <li>
          <strong>Blurry image:</strong> upload a bigger file (at least 512 × 512 for icons, 960 × 540 for
          banners) and use PNG for flat designs.
        </li>
        <li>
          <strong>Badly cropped:</strong> your image doesn&apos;t match the ratio. Resize it to 1:1 for the
          icon or 16:9 for the banner before uploading.
        </li>
        <li>
          <strong>GIF not moving:</strong> animated icons need Level 1 and animated banners need Level 3.
          Below that, Discord only uses the first frame.
        </li>
        <li>
          <strong>Upload fails:</strong> the file may be too large. Compress it or export a smaller version,
          then try again.
        </li>
      </ul>
    </>
  ),
  outro: (
    <>
      <h2>Keep Building Your Server</h2>
      <ul>
        <li>
          <Link href="/blog/how-to-add-stickers-to-discord-server">How to add stickers to a Discord server</Link>: sticker size, slots and upload steps
        </li>
        <li>
          <Link href="/blog/how-to-make-a-discord-server">How to make a Discord server</Link>: the full setup
          guide
        </li>
        <li>
          <Link href="/blog/aesthetic-discord-server-layout-ideas">
            Aesthetic Discord server layout ideas
          </Link>
          : themed channels, roles and colors
        </li>
        <li>
          <Link href="/blog/how-to-add-emojis-to-discord-server">How to add emojis to a Discord server</Link>:
          sizes, limits and uploads
        </li>
        <li>
          <Link href="/discord-server-names">Discord server names</Link>: cool, cute and aesthetic ideas
        </li>
        <li>
          <Link href="/">Discord font generator</Link>: fancy fonts for your server name and banner
        </li>
      </ul>
    </>
  ),
};
