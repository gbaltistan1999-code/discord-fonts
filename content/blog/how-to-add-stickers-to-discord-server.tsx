import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import type { BlogPost } from ".";

/** Sticker slots per Server Boost level. */
const slotRows = [
  ["No level", "0", "5"],
  ["Level 1", "2", "15"],
  ["Level 2", "7", "30"],
  ["Level 3", "14", "60"],
] as const;

const requirementRows = [
  ["File type", "PNG, APNG (animated PNG) or GIF"],
  ["Maximum file size", "512 KB"],
  ["Image size", "320 × 320 pixels (square)"],
  ["Name", "2 to 30 characters"],
  ["Related emoji", "One standard emoji that matches the sticker"],
] as const;

const compareRows = [
  ["Size in chat", "Small, inside the text", "Large, sent on its own"],
  ["Free slots", "50 static + 50 animated", "5"],
  ["Max file size", "256 KB", "512 KB"],
  ["Image size", "128 × 128 px", "320 × 320 px"],
  ["Use in messages and reactions", "Both", "Messages only"],
] as const;

export const addStickersToDiscordServer: BlogPost = {
  slug: "how-to-add-stickers-to-discord-server",
  title: "How to Add Stickers to a Discord Server (PC & Mobile)",
  metaTitle: "How to Add Stickers to Discord: Size, Slots & Steps (2026)",
  description:
    "Upload custom stickers to your Discord server on PC and mobile. Covers sticker size and file rules, slots per boost level, how to use and delete stickers, and upload fixes.",
  tagline: "Upload steps, size rules & slots",
  icon: "sparkle",
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  readingMinutes: 7,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "How many stickers can a Discord server have?",
      answer:
        "Every server gets 5 sticker slots for free. Boosting raises it to 15 at Level 1, 30 at Level 2 and 60 at Level 3.",
    },
    {
      question: "What size should a Discord sticker be?",
      answer:
        "Make it exactly 320 × 320 pixels and keep the file under 512 KB. PNG, APNG and GIF files work.",
    },
    {
      question: "Do I need Nitro to add stickers to my server?",
      answer:
        "No. Anyone with the Create Expressions permission can upload stickers to a server. Nitro is only needed to use one server's stickers in other servers.",
    },
    {
      question: "Can I upload stickers on Discord mobile?",
      answer:
        "Yes, in the current app. Open Server Settings, tap Stickers and tap Upload Sticker. If you don't see the option, update the app or use the desktop or browser version.",
    },
    {
      question: "Why won't my sticker upload?",
      answer:
        "The usual reasons are a file over 512 KB, the wrong file type, full sticker slots or a missing Create Expressions permission. Shrink or convert the file, free a slot, or ask an admin for the permission.",
    },
    {
      question: "Can I use stickers as reactions?",
      answer: "No. Stickers can only be sent as messages. For reactions, use emojis instead.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/how-to-add-stickers-to-discord-server.webp"
        alt="Discord server Stickers settings with an Upload Sticker button, 3 of 5 sticker slots used and the rules 320 × 320, PNG, APNG or GIF, 512 KB, next to a chat where Mia sends a large orange cat sticker holding a GG sign"
        href="/discord-symbols"
        label="Discord Symbols"
        priority
      />

      <p>
        Stickers are the big, expressive cousins of emojis. Instead of sitting inside a line of text, a
        sticker is sent on its own and fills the chat, which makes it perfect for reaction images, server
        mascots and inside jokes.
      </p>
      <p>
        This guide shows you how to add custom stickers to your Discord server on desktop and mobile, the
        exact file rules Discord checks, how many stickers you can have, and how to fix uploads that fail.
      </p>

      <h2 id="quick-answer">Quick Answer</h2>
      <p>
        Open <strong>Server Settings</strong>, click <strong>Stickers</strong>, then{" "}
        <strong>Upload Sticker</strong>. Pick a 320 × 320 PNG, APNG or GIF under 512 KB, give it a name and a
        related emoji, and click <strong>Upload</strong>. Every server can add 5 stickers for free.
      </p>

      <h2 id="permission">What You Need First</h2>
      <p>
        You need to be the server owner or have one of these permissions, the same ones used for{" "}
        <Link href="/blog/how-to-add-emojis-to-discord-server">custom emojis</Link>:
      </p>
      <ul>
        <li>
          <strong>Create Expressions</strong> lets you upload new stickers, emojis and soundboard sounds, and
          edit or delete the ones you added.
        </li>
        <li>
          <strong>Manage Expressions</strong> lets you edit or delete every sticker in the server.
        </li>
      </ul>
      <p>
        No Stickers option in your settings? Ask an admin to give your role one of these permissions in{" "}
        <strong>Server Settings → Roles</strong>.
      </p>

      <h2 id="pc">How to Add Stickers on PC (Windows, Mac and Browser)</h2>
      <ol>
        <li>
          Click your server name at the top left and choose <strong>Server Settings</strong>.
        </li>
        <li>
          Click <strong>Stickers</strong> in the left sidebar.
        </li>
        <li>
          Click <strong>Upload Sticker</strong>.
        </li>
        <li>
          Fill in the form:
          <ul>
            <li>
              <strong>Sticker Name:</strong> a short, clear name like &ldquo;happy cat&rdquo;.
            </li>
            <li>
              <strong>Related Emoji:</strong> one emoji that matches, like 😸. Discord uses it to suggest the
              sticker when people type that emoji.
            </li>
            <li>
              <strong>Description:</strong> optional, but it helps people using screen readers.
            </li>
            <li>
              <strong>File:</strong> click Browse and choose your image.
            </li>
          </ul>
        </li>
        <li>
          Check the preview, then click <strong>Upload</strong>.
        </li>
      </ol>

      <h2 id="mobile">How to Add Stickers on Mobile (iPhone and Android)</h2>
      <ol>
        <li>Open the server and tap the server name at the top.</li>
        <li>
          Tap <strong>Settings</strong>, then scroll down and tap <strong>Stickers</strong>.
        </li>
        <li>
          Tap <strong>Upload Sticker</strong> and choose an image from your phone. Allow photo access if
          you&apos;re asked.
        </li>
        <li>Enter a name and pick a related emoji.</li>
        <li>
          Tap <strong>Upload</strong>.
        </li>
      </ol>
      <p>
        Can&apos;t find the option? Update the Discord app, or open Discord in your phone&apos;s browser and
        follow the PC steps.
      </p>

      <h2 id="requirements">Discord Sticker Requirements</h2>
      <p>Discord checks every sticker against these rules:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Requirement</th>
              <th scope="col">Rule</th>
            </tr>
          </thead>
          <tbody>
            {requirementRows.map(([rule, value]) => (
              <tr key={rule}>
                <td>
                  <strong>{rule}</strong>
                </td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        JPG and WEBP don&apos;t work for stickers, even though they work for emojis. Convert them to PNG
        first.
      </p>

      <h2 id="slots">How Many Stickers Can a Server Have?</h2>
      <p>Sticker slots grow with your server&apos;s Boost level:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Server level</th>
              <th scope="col">Boosts needed</th>
              <th scope="col">Sticker slots</th>
            </tr>
          </thead>
          <tbody>
            {slotRows.map(([level, boosts, slots]) => (
              <tr key={level}>
                <td>
                  <strong>{level}</strong>
                </td>
                <td>{boosts}</td>
                <td>{slots}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        With only 5 free slots, pick stickers your members will actually send. If your server loses boosts,
        the extra stickers stay but can&apos;t be used until the level comes back.
      </p>

      <h2 id="make">How to Make a Great Sticker</h2>
      <ul>
        <li>
          <strong>Use a transparent background.</strong> A cut-out character looks clean in both light and
          dark mode. A white box around it doesn&apos;t.
        </li>
        <li>
          <strong>Add a thick outline.</strong> A white or dark border around the design keeps it readable on
          any theme.
        </li>
        <li>
          <strong>Keep text big and short.</strong> One or two words, like &ldquo;GG&rdquo; or
          &ldquo;same&rdquo;, read well. Long captions don&apos;t.
        </li>
        <li>
          <strong>Fill the square.</strong> Leave only a little space around the edges so the sticker looks
          big in chat.
        </li>
        <li>
          <strong>Shrink animated files.</strong> For APNG or GIF stickers, cut frames or colors until the
          file is under 512 KB.
        </li>
      </ul>
      <p>
        Free tools like Canva, Photopea or remove.bg can cut out a background and export a 320 × 320 PNG. Only
        upload images you made or have permission to use.
      </p>

      <h2 id="stickers-vs-emojis">Stickers vs Emojis</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Custom emojis</th>
              <th scope="col">Stickers</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map(([label, emoji, sticker]) => (
              <tr key={label}>
                <td>
                  <strong>{label}</strong>
                </td>
                <td>{emoji}</td>
                <td>{sticker}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Most servers use both: emojis for quick reactions and stickers for bigger moments. Our guide on{" "}
        <Link href="/blog/how-to-add-emojis-to-discord-server">how to add emojis to a Discord server</Link>{" "}
        covers the emoji side.
      </p>

      <h2 id="use">How to Send a Sticker</h2>
      <ol>
        <li>
          Click the <strong>sticker icon</strong> on the right of the message box (on mobile, tap the emoji
          button and switch to the Stickers tab).
        </li>
        <li>Find your server&apos;s stickers in the list, or search by name.</li>
        <li>Click a sticker to send it.</li>
      </ol>
      <p>
        You can also type the related emoji in the message box: Discord suggests matching stickers above it.
        Everyone can use a server&apos;s stickers inside that server. Using them in <strong>other</strong>{" "}
        servers needs Nitro.
      </p>

      <h2 id="manage">How to Edit or Delete a Sticker</h2>
      <ol>
        <li>
          Go to <strong>Server Settings → Stickers</strong>.
        </li>
        <li>Hover over the sticker (or tap it on mobile).</li>
        <li>Edit its name, emoji or description, or click the red X to delete it.</li>
      </ol>
      <p>Deleting a sticker frees its slot straight away, so you can upload a new one.</p>

      <h2 id="fixes">Sticker Upload Problems and Fixes</h2>
      <ul>
        <li>
          <strong>&ldquo;File too large&rdquo;:</strong> the file is over 512 KB. Compress it, reduce colors,
          or cut frames from an animation.
        </li>
        <li>
          <strong>File type not accepted:</strong> convert JPG or WEBP images to PNG.
        </li>
        <li>
          <strong>No Upload Sticker button:</strong> all your slots are full, or you&apos;re missing the
          Create Expressions permission.
        </li>
        <li>
          <strong>Sticker looks blurry or tiny:</strong> resize it to exactly 320 × 320 and fill more of the
          square.
        </li>
        <li>
          <strong>Animated sticker isn&apos;t moving:</strong> check that the file is a real APNG or GIF, and
          that animations aren&apos;t turned off in <strong>User Settings → Accessibility</strong> on your
          device.
        </li>
      </ul>
    </>
  ),
  outro: (
    <>
      <h2>Keep Building Your Server</h2>
      <ul>
        <li>
          <Link href="/blog/how-to-add-emojis-to-discord-server">How to add emojis to a Discord server</Link>:
          custom emojis, sizes and slots
        </li>
        <li>
          <Link href="/blog/discord-server-banner-and-icon">Discord server banner and icon</Link>: image sizes
          and boost levels
        </li>
        <li>
          <Link href="/blog/how-to-make-a-discord-server">How to make a Discord server</Link>: the full setup
          guide
        </li>
        <li>
          <Link href="/blog/discord-welcome-message-ideas">Discord welcome message ideas</Link>: greet new
          members with your new stickers
        </li>
        <li>
          <Link href="/discord-symbols">Discord symbols</Link>: decorations for channel and role names
        </li>
      </ul>
    </>
  ),
};
