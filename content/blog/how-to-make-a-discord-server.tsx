import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { CopyBlock, CopyChipRow } from "@/components/ServerLayouts";
import { convert } from "@/lib/fonts";
import type { BlogPost } from ".";

const starterLayout = `📌 INFORMATION
  #welcome
  #rules
  #announcements
  #roles

💬 COMMUNITY
  #general
  #introductions
  #media
  #off-topic

🎮 HANGOUT
  🔊 General Voice
  🔊 Gaming
  🔊 AFK

🛡️ STAFF (private)
  #mod-chat
  #mod-logs`;

const styledChannels = [
  "📌・welcome",
  "📜・rules",
  "📢・announcements",
  "💬・general",
  "👋・introductions",
  "🎨・media",
  "🎮・gaming",
  "🌙・off-topic",
];

const styledServerNames = [
  convert("bold-serif", "Night Owls"),
  convert("bold-script", "Night Owls"),
  convert("small-caps", "Night Owls"),
  convert("double-struck", "Night Owls"),
];

export const makeADiscordServer: BlogPost = {
  slug: "how-to-make-a-discord-server",
  title: "How to Make a Discord Server (Step-by-Step Beginner Guide)",
  metaTitle: "How to Make a Discord Server on PC and Mobile (2026 Guide)",
  description:
    "Create a Discord server on PC or mobile in a few minutes, then set up channels, roles, rules and invites. Includes a starter channel layout you can copy.",
  tagline: "Create, set up & grow your server",
  icon: "chat",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  readingMinutes: 8,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "Is it free to make a Discord server?",
      answer:
        "Yes. Anyone with a Discord account can create a server for free. Nitro and server boosts only add extras like a server banner, more emoji slots and higher audio quality.",
    },
    {
      question: "How many Discord servers can I make?",
      answer:
        "There is no separate limit on servers you own, but you can only be a member of 100 servers at once (200 with Nitro). Servers you create count toward that number.",
    },
    {
      question: "Can I make a Discord server on my phone?",
      answer:
        "Yes. In the Discord app on iPhone or Android, open the server list, tap the + (Add a Server) button and choose Create My Own. The steps are the same as on desktop.",
    },
    {
      question: "Should I use a server template or start from scratch?",
      answer:
        "Templates like Gaming, Friends or Study Group give you a few ready-made channels, which is handy for a quick start. Starting from scratch gives you a cleaner layout. You can rename, add or delete any channel later either way.",
    },
    {
      question: "How do I make my Discord server look aesthetic?",
      answer:
        "Use emojis and a separator like ・ in channel names, pick matching role colors, and style your server name with a Unicode font. Our aesthetic server layout ideas post has full themes you can copy.",
    },
    {
      question: "How do I delete a Discord server I made?",
      answer:
        "Open Server Settings, scroll to the bottom of the menu and choose Delete Server, then type the server name to confirm. Only the owner can do this, and it cannot be undone.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/how-to-make-a-discord-server.webp"
        alt="Create Your Server dialog in Discord with the server name Night Owls, next to the finished server showing information and community channels and Admin, Moderator and Member roles"
        href="/discord-server-names"
        label="Discord Server Names"
        priority
      />

      <p>
        Making a Discord server takes about a minute. Making a server people actually want to join takes a
        little more thought: clear channels, a few roles, some rules and a friendly welcome. This guide covers
        both.
      </p>
      <p>
        You&apos;ll learn how to create a server on desktop and mobile, then set it up step by step, with a
        starter channel layout you can copy and links to templates for every part of your server.
      </p>

      <h2>How to Make a Discord Server on PC (Windows, Mac and Browser)</h2>
      <ol>
        <li>
          Open Discord and click the <strong>+</strong> (<strong>Add a Server</strong>) button at the bottom
          of the server list on the left.
        </li>
        <li>
          Choose <strong>Create My Own</strong>, or pick a template like Gaming, Friends or Study Group.
        </li>
        <li>
          Choose who it&apos;s for: <strong>For me and my friends</strong> or{" "}
          <strong>For a club or community</strong>. You can skip this question.
        </li>
        <li>
          Type a <strong>server name</strong> and upload a <strong>server icon</strong> (optional, you can add
          one later).
        </li>
        <li>
          Click <strong>Create</strong>. Your new server opens straight away.
        </li>
      </ol>

      <h2>How to Make a Discord Server on Mobile (iPhone and Android)</h2>
      <ol>
        <li>Open the Discord app and go to your server list.</li>
        <li>
          Tap the <strong>+</strong> (<strong>Add a Server</strong>) button.
        </li>
        <li>
          Tap <strong>Create My Own</strong> or choose a template.
        </li>
        <li>Pick who the server is for, or skip the question.</li>
        <li>
          Enter a name, add an icon if you want, and tap <strong>Create Server</strong>.
        </li>
      </ol>
      <p>
        <strong>Template or from scratch?</strong> Templates add a few starter channels for you. If you
        already know what you want, Create My Own gives you a cleaner start with just a <code>#general</code>{" "}
        text channel and a General voice channel.
      </p>

      <h2>Step 1: Pick a Server Name and Icon</h2>
      <p>
        Your server name is the first thing people see in an invite, so keep it short and easy to remember.
        Need ideas? Browse our <Link href="/discord-server-names">Discord server names</Link> list.
      </p>
      <p>Server names accept Unicode, so you can give yours a fancy font. Tap one to copy it:</p>
      <CopyChipRow items={styledServerNames} />
      <p>
        Make your own with the <Link href="/">Discord font generator</Link>. For the icon, use a square image
        of at least 512 × 512 pixels. It shows as a circle, so keep the important part in the middle. See our
        <Link href="/blog/discord-server-banner-and-icon">server banner and icon guide</Link> for every size.
      </p>
      <p>
        To change either later, open <strong>Server Settings → Overview</strong>.
      </p>

      <h2>Step 2: Set Up Your Channels and Categories</h2>
      <p>
        Categories are the folders in your channel list, and channels go inside them. A good layout puts
        information at the top, chat in the middle and voice channels at the bottom. Here&apos;s a starter
        layout that works for most servers:
      </p>
      <CopyBlock text={starterLayout} label="Copy starter layout" />
      <p>To add them:</p>
      <ol>
        <li>
          <strong>Create a category:</strong> right-click an empty spot in the channel list (or tap the server
          name on mobile) and choose <strong>Create Category</strong>.
        </li>
        <li>
          <strong>Create a channel:</strong> click the <strong>+</strong> next to a category name, choose{" "}
          <strong>Text</strong> or <strong>Voice</strong>, type a name and click{" "}
          <strong>Create Channel</strong>.
        </li>
        <li>
          <strong>Reorder:</strong> drag channels and categories up or down on desktop.
        </li>
      </ol>
      <p>Want your channel names to look nicer? Add an emoji and a separator. Tap one to copy:</p>
      <CopyChipRow items={styledChannels} />
      <p>
        For complete themed setups (pastel, gothic, anime, gaming and more), see our{" "}
        <Link href="/blog/aesthetic-discord-server-layout-ideas">aesthetic Discord server layout ideas</Link>.
      </p>

      <h2>Step 3: Make Roles</h2>
      <p>Roles give members colored names and control what they can do. Start with just a few:</p>
      <ul>
        <li>
          <strong>Admin:</strong> trusted people who help run the server.
        </li>
        <li>
          <strong>Moderator:</strong> can delete messages and time out members.
        </li>
        <li>
          <strong>Member:</strong> everyone who has joined and agreed to the rules.
        </li>
      </ul>
      <p>
        Go to <strong>Server Settings → Roles → Create Role</strong>. Our guide on{" "}
        <Link href="/blog/how-to-make-roles-in-discord">how to make roles in Discord</Link> walks through
        colors, permissions and role order in detail.
      </p>

      <h2>Step 4: Write Your Rules</h2>
      <p>
        Even a small friend server runs smoother with a few clear rules. Post them in a <code>#rules</code>{" "}
        channel that only admins can type in. You can copy a ready-made set from our{" "}
        <Link href="/blog/discord-server-rules-template">Discord server rules template</Link>.
      </p>
      <p>
        To make a channel read-only: open the channel&apos;s settings (the gear icon), go to{" "}
        <strong>Permissions</strong>, select <code>@everyone</code> and turn off{" "}
        <strong>Send Messages</strong>.
      </p>

      <h2>Step 5: Welcome New Members</h2>
      <p>
        A short welcome message tells new people where to start. Pin one in <code>#welcome</code> that points
        to the rules and the main chat. Grab one from our{" "}
        <Link href="/blog/discord-welcome-message-ideas">Discord welcome message ideas</Link>.
      </p>
      <p>
        Discord can also post an automatic message when someone joins. Turn it on in{" "}
        <strong>Server Settings → Overview → System Messages Channel</strong>.
      </p>

      <h2>Step 6: Add Custom Emojis</h2>
      <p>
        Custom emojis give your server personality, and every server gets free emoji slots. Upload them in{" "}
        <strong>Server Settings → Emoji</strong>. Our guide on{" "}
        <Link href="/blog/how-to-add-emojis-to-discord-server">how to add emojis to a Discord server</Link>{" "}
        covers sizes, limits and fixes. Want bigger reaction images too? See{" "}
        <Link href="/blog/how-to-add-stickers-to-discord-server">
          how to add stickers to a Discord server
        </Link>
        .
      </p>

      <h2>Step 7: Invite People</h2>
      <ol>
        <li>
          Click the server name at the top left and choose <strong>Invite People</strong>.
        </li>
        <li>
          Click <strong>Copy</strong> to copy the invite link, or send it straight to friends from the list.
        </li>
        <li>
          Invite links expire after 7 days by default. To make a permanent link, click{" "}
          <strong>Edit invite link</strong> and set <strong>Expire After</strong> to <strong>Never</strong>.
        </li>
      </ol>

      <h2>Optional: Turn On Community Features</h2>
      <p>
        If your server is public or growing, go to <strong>Server Settings → Enable Community</strong>. It
        unlocks extras like a welcome screen, onboarding questions, announcement channels, rules screening and
        server insights. Discord will ask you to set a verification level, turn on the explicit media filter,
        and choose a rules channel and an updates channel.
      </p>

      <h2>Tips for a Server People Stay In</h2>
      <ul>
        <li>
          <strong>Start small.</strong> Five or six channels feel busier than twenty empty ones. Add more as
          people ask for them.
        </li>
        <li>
          <strong>Keep the important stuff at the top.</strong> Welcome, rules and announcements should be the
          first things new members see.
        </li>
        <li>
          <strong>Use a consistent style.</strong> Pick one emoji style and one separator for all channel
          names.
        </li>
        <li>
          <strong>Give only the permissions people need.</strong> Never give Administrator to someone you
          don&apos;t fully trust.
        </li>
        <li>
          <strong>Check it as a member.</strong> Use <strong>View Server As Role</strong> in role settings to
          see what new people see.
        </li>
      </ul>
    </>
  ),
  outro: (
    <>
      <h2>Keep Building Your Server</h2>
      <ul>
        <li>
          <Link href="/blog/how-to-create-events-in-discord">How to create events in Discord</Link>: schedule
          game nights, Q&amp;As and more
        </li>
        <li>
          <Link href="/blog/how-to-set-up-automod-in-discord">How to set up AutoMod in Discord</Link>: block
          spam, scams and bad words automatically
        </li>
        <li>
          <Link href="/blog/how-to-make-a-private-channel-in-discord">
            How to make a private channel in Discord
          </Link>
          : staff chats, VIP lounges and members-only areas
        </li>
        <li>
          <Link href="/blog/discord-server-banner-and-icon">Discord server banner and icon</Link>: sizes,
          boost levels and setup
        </li>
        <li>
          <Link href="/blog/discord-announcement-templates">Discord announcement templates</Link>: posts for
          your #announcements channel
        </li>
        <li>
          <Link href="/blog/aesthetic-discord-server-layout-ideas">
            Aesthetic Discord server layout ideas
          </Link>
          : themed channels, categories and roles
        </li>
        <li>
          <Link href="/blog/how-to-make-roles-in-discord">How to make roles in Discord</Link>: colors,
          permissions and role order
        </li>
        <li>
          <Link href="/blog/discord-server-rules-template">Discord server rules template</Link>: rules to copy
        </li>
        <li>
          <Link href="/blog/discord-welcome-message-ideas">Discord welcome message ideas</Link>: greetings for
          new members
        </li>
        <li>
          <Link href="/discord-server-names">Discord server names</Link>: cool, cute and aesthetic ideas
        </li>
        <li>
          <Link href="/">Discord font generator</Link>: fancy fonts for your server and channel names
        </li>
      </ul>
    </>
  ),
};
