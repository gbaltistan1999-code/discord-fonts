import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { DisplayNameFonts } from "@/components/DisplayNameFonts";
import type { BlogPost } from ".";

export const discordDisplayNameStyles: BlogPost = {
  slug: "discord-display-name-styles",
  title: "Discord Display Name Styles: Fonts, Effects and Colors",
  metaTitle: "Discord Display Name Styles: Fonts, Effects & Colors (2026)",
  description:
    "How to change your Discord display name style with Nitro: fonts, effects like Gradient and Neon, and colors, plus a free way to get a fancy name.",
  tagline: "Nitro name styles & the free alternative",
  icon: "type",
  datePublished: "2026-11-30",
  dateModified: "2026-12-06",
  readingMinutes: 6,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "Do I need Nitro for Discord display name styles?",
      answer:
        "Yes. Display Name Styles are a Nitro perk. Without Nitro, you can still get a fancy-looking name for free by pasting Unicode font letters into your display name.",
    },
    {
      question: "Why can't I find Display Name Styles in my settings?",
      answer:
        "Discord has been rolling the feature out gradually, so check that you have an active Nitro subscription and that your app is up to date. Look for Display Name Style in Edit Profile (or User Settings → Profiles). If it still isn't there, it may not have reached your account yet.",
    },
    {
      question: "How do I make my name glow on Discord?",
      answer:
        "Use the Neon effect in Display Name Styles (Nitro). Open Edit Profile, choose Display Name Style, pick Neon and a color, then save. Without Nitro there's no glow effect, but you can still style your name with free Unicode fonts.",
    },
    {
      question: "Can other people see my display name style?",
      answer:
        "Yes, other users see your style on your profile and in supported places in the app. In some places Discord shows a simpler version, for example without animation, and anyone can turn styles off for themselves in the Accessibility settings.",
    },
    {
      question: "How do I turn off other people's display name styles?",
      answer:
        "Open User Settings, go to Accessibility and switch off the Display Name Styles option. Names will then show in Discord's normal font for you.",
    },
    {
      question: "What happens to my name style if my Nitro ends?",
      answer:
        "Your style stops showing and your display name goes back to the normal look. Unicode font letters are different: they are part of the name itself, so they stay no matter what.",
    },
    {
      question: "Does a display name style change my username?",
      answer:
        "No. Styles only change how your display name looks. Your username (the unique @handle) stays plain, because usernames only allow lowercase letters, numbers, periods and underscores.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/discord-display-name-styles.webp"
        alt="Discord Edit Profile screen with Display Name Style options: font tiles, Solid, Gradient, Neon, Toon and Pop effects, purple and pink colors, and a profile preview with the name Moonlight in a gradient font"
        href="/discord-name-generator"
        label="Discord Name Generator"
        priority
      />

      <p>
        Discord now lets Nitro members change how their name looks with <strong>Display Name Styles</strong>:
        a different font, an effect like Gradient or Neon, and your own colors. It&apos;s the first time
        Discord has offered real name fonts inside the app.
      </p>
      <p>
        This guide shows how to set up your display name style, what each option does and where it shows. If
        you don&apos;t have Nitro, skip to the <a href="#free">free alternative</a>: Unicode fonts you can
        paste into any display name, with a tool to make one right here.
      </p>

      <h2 id="what">What Are Discord Display Name Styles?</h2>
      <p>Display Name Styles change the look of your display name (the name people see in chat). You pick:</p>
      <ul>
        <li>
          <strong>A font,</strong> from a set of styles designed by Discord, from bold and rounded to
          handwritten and pixel-style.
        </li>
        <li>
          <strong>An effect,</strong> such as <strong>Solid</strong>, <strong>Gradient</strong>,{" "}
          <strong>Neon</strong>, <strong>Toon</strong> and <strong>Pop</strong>. Neon is the one that makes
          your name <strong>glow</strong>. Discord has added more over time, so your app may show extra
          options.
        </li>
        <li>
          <strong>Colors</strong> for the effect, so your name can match your profile theme.
        </li>
      </ul>
      <p>
        Styles are a <strong>Nitro</strong> perk, and Discord has been rolling them out gradually, so some
        accounts get them later than others.
      </p>

      <h2 id="how">How to Change Your Display Name Style</h2>
      <h3>On desktop and browser</h3>
      <ol>
        <li>
          Click your profile picture at the bottom left, then choose <strong>Edit Profile</strong>. You can
          also open <strong>User Settings → Profiles</strong>.
        </li>
        <li>
          Find <strong>Display Name Style</strong> and open the style picker.
        </li>
        <li>Choose a font, then an effect.</li>
        <li>Pick your colors and check the preview on the right.</li>
        <li>
          Click <strong>Save Changes</strong>.
        </li>
      </ol>
      <h3>On mobile (iPhone and Android)</h3>
      <ol>
        <li>
          Tap your profile picture (the <strong>You</strong> tab), then <strong>Edit Profile</strong>.
        </li>
        <li>
          Tap <strong>Display Name Style</strong>, choose a font, effect and colors, then save.
        </li>
      </ol>
      <p>
        Menu names can change between Discord updates. If you can&apos;t see the option, update the app and
        make sure your Nitro is active.
      </p>

      <h2 id="where">Where Your Name Style Shows</h2>
      <ul>
        <li>
          <strong>Your profile</strong> shows the full style, with any animation.
        </li>
        <li>
          <strong>Chats, servers and DM lists</strong> can show a simpler version, for example without
          animation or with only some parts of the style.
        </li>
        <li>
          <strong>Server profiles:</strong> with Nitro you can set a different display name for each server,
          and your style follows your server profile there.
        </li>
        <li>
          <strong>Role colors still matter.</strong> In servers, members&apos; names normally take the color
          of their highest role. See our guide on{" "}
          <Link href="/blog/how-to-make-roles-in-discord">how to make roles in Discord</Link> to learn how
          role colors work.
        </li>
      </ul>
      <p>
        Anyone can hide name styles for themselves: <strong>User Settings → Accessibility</strong>, then turn
        off <strong>Display Name Styles</strong>. This is handy if animated or colorful names are hard for you
        to read.
      </p>

      <h2 id="free">Free Alternative: Unicode Fonts for Your Display Name</h2>
      <p>
        No Nitro? You can still get a fancy name. Unicode fonts are special letters, like 𝐁𝐨𝐥𝐝 or 𝓒𝓾𝓻𝓼𝓲𝓿𝓮,
        that look like a different font. Because they are part of the name itself, everyone sees them, on
        every device, with no subscription. Type your name below and tap a style to copy it:
      </p>
      <DisplayNameFonts />
      <p>
        Discord display names can be up to 32 characters, and the counter on each style shows whether yours
        fits. For more styles and symbols, use our full{" "}
        <Link href="/discord-name-generator">Discord name generator</Link> or the{" "}
        <Link href="/">Discord font generator</Link> with 220+ fonts.
      </p>

      <h2 id="compare">Nitro Name Styles vs Free Unicode Fonts</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Nitro Display Name Styles</th>
              <th scope="col">Unicode fonts</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Price</th>
              <td>Needs Nitro</td>
              <td>Free</td>
            </tr>
            <tr>
              <th scope="row">Colors and effects</th>
              <td>Yes: gradients, neon and more</td>
              <td>No (role colors still apply in servers)</td>
            </tr>
            <tr>
              <th scope="row">Number of looks</th>
              <td>Discord&apos;s set of fonts and effects</td>
              <td>Hundreds of fonts and symbols</td>
            </tr>
            <tr>
              <th scope="row">Easy to search and @mention</th>
              <td>Yes, your name is still plain letters</td>
              <td>Harder, since the letters are special characters</td>
            </tr>
            <tr>
              <th scope="row">Screen readers</th>
              <td>Read your name normally</td>
              <td>May read it oddly or skip it</td>
            </tr>
            <tr>
              <th scope="row">Works outside Discord</th>
              <td>No</td>
              <td>Yes, copy it to Instagram, TikTok and games</td>
            </tr>
            <tr>
              <th scope="row">If Nitro ends</th>
              <td>Style disappears</td>
              <td>Stays, because it&apos;s part of the name</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Which should you use?</strong> If you already have Nitro, Display Name Styles give the most
        polished look and keep your name easy to find. If you don&apos;t, Unicode fonts are the best free
        option. Choose a readable style so friends can still find and mention you.
      </p>

      <h2 id="tips">Tips for a Great-Looking Name</h2>
      <ul>
        <li>
          <strong>Keep it readable.</strong> A name people can&apos;t read is a name people can&apos;t
          mention.
        </li>
        <li>
          <strong>Match your profile.</strong> Use the same colors in your name style, banner and profile
          theme.
        </li>
        <li>
          <strong>Check server rules.</strong> Some servers ask for plain, mentionable nicknames and may
          rename fancy ones.
        </li>
        <li>
          <strong>Add a symbol, not ten.</strong> One star or heart from our{" "}
          <Link href="/discord-symbols">Discord Symbols</Link> page looks cleaner than a name full of
          decorations.
        </li>
        <li>
          <strong>Finish your profile.</strong> Pair your name with a matching bio from our{" "}
          <Link href="/discord-bio-ideas">Discord bio ideas</Link>.
        </li>
      </ul>
    </>
  ),
  outro: (
    <>
      <h2>More Ways to Customize Your Discord</h2>
      <ul>
        <li>
          <Link href="/blog/discord-profile-banner-and-colors">Discord profile banner and colors</Link>:
          banner size, banner color and profile themes
        </li>
        <li>
          <Link href="/blog/how-to-change-font-on-discord">How to change your font on Discord</Link>: fancy
          fonts for names, bios, messages and server names
        </li>
        <li>
          <Link href="/blog/how-to-change-nickname-on-discord">How to change your nickname on Discord</Link>:
          set a different name in each server
        </li>
        <li>
          <Link href="/blog/what-font-does-discord-use">What font does Discord use?</Link>: the fonts behind
          Discord&apos;s app and logo
        </li>
        <li>
          <Link href="/discord-name-generator">Discord name generator</Link>: stylish names with symbols,
          checked against the 32-character limit
        </li>
      </ul>
    </>
  ),
};
