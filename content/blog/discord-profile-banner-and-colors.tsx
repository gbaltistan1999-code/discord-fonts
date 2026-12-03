import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { ColorSwatches, CopyChipRow } from "@/components/ServerLayouts";
import type { BlogPost } from ".";

/** Feature, free or Nitro, what it does. */
const featureRows = [
  ["Banner color", "Free", "A solid color across the top of your profile"],
  ["Profile banner image", "Nitro", "A picture or GIF across the top of your profile"],
  ["Profile theme colors", "Nitro", "Two colors that tint your whole profile card"],
  ["Per-server profile", "Nitro", "A different avatar, banner and bio in each server"],
  ["Avatar decorations & profile effects", "Shop", "Animated frames and effects, bought in the Shop"],
] as const;

const palettes = [
  {
    name: "Night sky",
    colors: [
      { hex: "#1E1B4B", name: "midnight" },
      { hex: "#4C1D95", name: "deep violet" },
      { hex: "#A78BFA", name: "lavender" },
    ],
  },
  {
    name: "Soft pastel",
    colors: [
      { hex: "#F9C6D9", name: "pink" },
      { hex: "#C9E4FF", name: "baby blue" },
      { hex: "#FFF1C1", name: "butter" },
    ],
  },
  {
    name: "Neon gamer",
    colors: [
      { hex: "#0F172A", name: "charcoal" },
      { hex: "#00E5FF", name: "cyan" },
      { hex: "#FF2E88", name: "hot pink" },
    ],
  },
  {
    name: "Forest",
    colors: [
      { hex: "#1F3A2E", name: "pine" },
      { hex: "#6B8F71", name: "sage" },
      { hex: "#E9DFC7", name: "cream" },
    ],
  },
] as const;

const bioDividers = ["⋆｡°✩ ──────── ✩°｡⋆", "┈┈┈┈┈┈ ♡ ┈┈┈┈┈┈", "꒰ ⋆ ꒱ ─── ꒰ ⋆ ꒱", "▸ ", "♡ ", "✦ "];

export const discordProfileBannerAndColors: BlogPost = {
  slug: "discord-profile-banner-and-colors",
  title: "How to Change Your Discord Profile Banner and Colors",
  metaTitle: "Discord Profile Banner Size & How to Change It (2026)",
  description:
    "Change your Discord profile banner, banner color and profile theme on PC and mobile. Includes the right banner size, what's free vs Nitro, and color palettes to copy.",
  tagline: "Banner, colors & profile themes",
  icon: "palette",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  readingMinutes: 6,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "What size is a Discord profile banner?",
      answer:
        "Use 600 × 240 pixels or larger in a 5:2 ratio. PNG, JPG and GIF work. Keep important details away from the bottom left, where your avatar covers the banner.",
    },
    {
      question: "Can I get a Discord profile banner without Nitro?",
      answer:
        "Not an image banner. Without Nitro you can still pick a solid banner color, which shows across the top of your profile.",
    },
    {
      question: "Why can't I see the banner color option?",
      answer:
        "The banner color only shows when you don't have an image banner. If you have Nitro and uploaded a banner, remove it to see the color picker again.",
    },
    {
      question: "What is a Discord profile theme?",
      answer:
        "A Nitro feature that colors your whole profile card: a primary color for the background gradient and an accent color for the border. It's different from your app theme, which only you see.",
    },
    {
      question: "Can I have a different banner in each server?",
      answer:
        "Yes, with Nitro. Per-server profiles let you set a different avatar, banner and About Me in each server.",
    },
    {
      question: "Can other people see my profile colors?",
      answer:
        "Yes. Your banner, banner color and profile theme show to everyone who opens your profile. Your app theme (Light, Dark, Onyx) is only visible to you.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/discord-profile-banner-and-colors.webp"
        alt="Discord Profiles settings with a Change Banner button marked Nitro, banner color #4C1D95, and Primary and Accent profile theme colors, next to a profile card for Luna with a night-sky banner, avatar and About Me section"
        href="/discord-bio-ideas"
        label="Discord Bio Ideas"
        priority
      />

      <p>
        Your profile is the card people see when they click your name. The banner across the top and the
        colors of the card do a lot of work: they make your profile look like yours before anyone reads a
        word.
      </p>
      <p>
        This guide shows you how to change your Discord profile banner, banner color and profile theme on
        desktop and mobile, which parts are free and which need Nitro, and the best banner size to use.
      </p>

      <h2 id="free-vs-nitro">What You Can Change: Free vs Nitro</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">Needs</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            {featureRows.map(([feature, needs, what]) => (
              <tr key={feature}>
                <td>
                  <strong>{feature}</strong>
                </td>
                <td>{needs}</td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Your avatar, display name, pronouns and About Me are free for everyone. For a fancy display name, see{" "}
        <Link href="/blog/discord-display-name-styles">Discord display name styles</Link>.
      </p>

      <h2 id="pc">How to Change Your Profile Banner on PC</h2>
      <ol>
        <li>
          Click the <strong>gear icon</strong> (User Settings) next to your name at the bottom left.
        </li>
        <li>
          Open <strong>Profiles</strong> and stay on the <strong>User Profile</strong> tab.
        </li>
        <li>
          <strong>With Nitro:</strong> under <strong>Profile Banner</strong>, click{" "}
          <strong>Change Banner</strong>, upload an image or GIF and adjust the crop.
        </li>
        <li>
          <strong>Without Nitro:</strong> under <strong>Banner Color</strong>, click the color box and pick a
          color, or paste a hex code like <code>#4C1D95</code>.
        </li>
        <li>
          Check the preview on the right, then click <strong>Save Changes</strong>.
        </li>
      </ol>

      <h2 id="mobile">How to Change Your Profile Banner on Mobile</h2>
      <ol>
        <li>
          Tap your <strong>avatar</strong> (the <strong>You</strong> tab) at the bottom right.
        </li>
        <li>
          Tap <strong>Edit Profile</strong>.
        </li>
        <li>
          Tap the banner area at the top. With Nitro, choose <strong>Change Banner</strong> and pick an image.
          Without Nitro, choose a <strong>banner color</strong>.
        </li>
        <li>
          Tap <strong>Save</strong>.
        </li>
      </ol>

      <h2 id="size">Discord Profile Banner Size</h2>
      <ul>
        <li>
          <strong>Size:</strong> at least <strong>600 × 240 pixels</strong>. Larger is fine if you keep the
          same shape.
        </li>
        <li>
          <strong>Ratio:</strong> <strong>5:2</strong> (wide and short). Other shapes get cropped.
        </li>
        <li>
          <strong>Formats:</strong> PNG, JPG and GIF. Animated GIF banners work with Nitro.
        </li>
        <li>
          <strong>Safe area:</strong> your avatar sits over the bottom left of the banner, so keep faces and
          text toward the center or right.
        </li>
      </ul>
      <p>
        Free tools like Canva or Photopea let you set a custom 600 × 240 canvas so you start at the right
        size.
      </p>

      <h2 id="theme">How to Set Your Profile Theme Colors (Nitro)</h2>
      <p>
        A profile theme tints your whole profile card, not just the banner. You pick two colors: a{" "}
        <strong>primary</strong> color for the card&apos;s background gradient and an <strong>accent</strong>{" "}
        color for its border.
      </p>
      <ol>
        <li>
          Go to <strong>User Settings → Profiles</strong>.
        </li>
        <li>
          Find <strong>Profile Theme</strong>.
        </li>
        <li>Click each color box and pick a color, or paste a hex code.</li>
        <li>
          Click <strong>Save Changes</strong>.
        </li>
      </ol>
      <p>
        Your profile theme is different from your app theme. The app theme (Light, Ash, Dark or Onyx) changes
        how Discord looks for you only. See our guide on{" "}
        <Link href="/blog/how-to-change-discord-theme">how to change your Discord theme</Link> for that.
      </p>

      <h2 id="palettes">Profile Color Palettes to Copy</h2>
      <p>
        Tap a color to copy its hex code, then paste it into the banner color or profile theme box. A dark
        primary color with a lighter accent usually reads best.
      </p>
      {palettes.map((palette) => (
        <div key={palette.name}>
          <h3>{palette.name}</h3>
          <ColorSwatches colors={palette.colors} />
        </div>
      ))}

      <h2 id="match">Make Your Whole Profile Match</h2>
      <ul>
        <li>
          <strong>Pick one color story.</strong> Pull your banner color from your avatar, so the two look like
          a set.
        </li>
        <li>
          <strong>Style your name.</strong> Use a Unicode font from our{" "}
          <Link href="/">Discord font generator</Link> for your display name, or Nitro&apos;s{" "}
          <Link href="/blog/discord-display-name-styles">display name styles</Link>.
        </li>
        <li>
          <strong>Decorate your bio.</strong> Add a divider or bullet symbols to your About Me. Tap one to
          copy:
        </li>
      </ul>
      <CopyChipRow items={bioDividers} />
      <p>
        Need words to go with it? Browse our <Link href="/discord-bio-ideas">Discord bio ideas</Link> and{" "}
        <Link href="/discord-status-ideas">Discord status ideas</Link>, and find more decorations on the{" "}
        <Link href="/discord-symbols">Discord symbols</Link> page.
      </p>

      <h2 id="fixes">Profile Banner Problems and Fixes</h2>
      <ul>
        <li>
          <strong>No Change Banner option:</strong> image banners need Nitro. Use a banner color instead.
        </li>
        <li>
          <strong>Banner color missing:</strong> you have an image banner. Remove it to choose a color.
        </li>
        <li>
          <strong>Banner looks cropped:</strong> resize your image to a 5:2 ratio, such as 600 × 240, before
          uploading.
        </li>
        <li>
          <strong>Changes not showing:</strong> make sure you clicked Save Changes, then restart the app.
          Other people may need to reopen your profile to see the update.
        </li>
        <li>
          <strong>GIF not moving:</strong> animated banners need Nitro. Without it, the upload option
          isn&apos;t available.
        </li>
      </ul>
    </>
  ),
  outro: (
    <>
      <h2>More Ways to Customize Your Discord</h2>
      <ul>
        <li>
          <Link href="/blog/discord-display-name-styles">Discord display name styles</Link>: fonts, effects
          and colors for your name
        </li>
        <li>
          <Link href="/blog/how-to-change-discord-theme">How to change your Discord theme</Link>: Light, Dark,
          Onyx and custom colors
        </li>
        <li>
          <Link href="/blog/how-to-change-nickname-on-discord">How to change your nickname on Discord</Link>:
          a different name in each server
        </li>
        <li>
          <Link href="/discord-bio-ideas">Discord bio ideas</Link>: About Me text to match your profile
        </li>
        <li>
          <Link href="/">Discord font generator</Link>: fancy fonts for your display name and bio
        </li>
      </ul>
    </>
  ),
};
