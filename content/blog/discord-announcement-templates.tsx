import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { CopyBlock, CopyLineList } from "@/components/ServerLayouts";
import type { BlogPost } from ".";

const templates = [
  {
    name: "Server update",
    note: "For new channels, features, bots or changes to how the server works.",
    text: `# 📢 Server Update

Hey @everyone! Here's what's new:

**✨ New**
- [New channel or feature]
- [Another change]

**🔧 Changed**
- [What changed and why]

> Questions? Ask in #help or ping a moderator.
-# Thanks for being part of the server 💙`,
  },
  {
    name: "Event announcement",
    note: "Game nights, watch parties, study sessions and community calls.",
    text: `# 🎉 [Event Name]

Join us for **[what's happening]**!

📅 **When:** [date and time]
📍 **Where:** 🔊 [voice channel name]
🎁 **Prizes:** [optional]

React with ✅ if you're coming so we know how many to expect!

-# @everyone · Can't make it? We'll post the highlights in #media`,
  },
  {
    name: "Giveaway",
    note: "Keep the rules short and the end time clear.",
    text: `# 🎁 GIVEAWAY TIME!

We're giving away **[prize]** to **[number]** lucky winner(s)!

**How to enter:**
1. React with 🎉 to this message
2. [Optional: be a member for 7+ days]
3. [Optional: follow the rules in #rules]

⏰ **Ends:** [date and time]

-# Winners are picked at random and announced here. Good luck! 🍀`,
  },
  {
    name: "Rule change",
    note: "Say what changed, why, and from when, so nobody feels caught out.",
    text: `## 📜 Rules Update

Hi @everyone, we've updated the server rules.

**What changed:**
- [Rule that was added or changed]
- [Another change]

**Why:** [one short reason]

These rules apply from **[date]**. Please give #rules a quick read.
-# Questions about the new rules? Message a moderator.`,
  },
  {
    name: "Maintenance or downtime",
    note: "For bot outages, game server restarts or planned channel changes.",
    text: `## 🛠️ Scheduled Maintenance

Heads up, @here!

[Bot / game server / channel] will be **offline** on [date] from [start time] to [end time] while we [reason].

Thanks for your patience! We'll post here when everything is back. ✅`,
  },
  {
    name: "Member milestone",
    note: "Celebrate member counts, server birthdays and boosts.",
    text: `# 🥳 We hit [number] members!

From [a few friends] to **[number]** of you: thank you all for making this server what it is. 💜

To celebrate:
- 🎨 [New emoji, role or color]
- 🎮 [Special event on date]

-# Here's to the next [number]!`,
  },
  {
    name: "Staff applications",
    note: "When you need new moderators or helpers.",
    text: `## 🛡️ Staff Applications Are Open!

We're looking for new **[Moderators / Helpers]** to help keep the server safe and friendly.

**You should:**
- Be active and in the server for [time]
- Know the rules in #rules
- Be friendly and patient

📝 **Apply here:** [link or channel]
⏰ **Closes:** [date]`,
  },
  {
    name: "Going live",
    note: "For streamers and content creators sharing a stream or new video.",
    text: `## 🔴 LIVE NOW!

[Name] is live playing **[game or topic]**!

👉 [stream or video link]

Come hang out and say hi in chat! 💬
-# @[Notifications role] · Get this role in #roles to hear about every stream`,
  },
];

const quickLines = [
  "📢 New channel alert! Check out #[channel] for [topic].",
  "🎉 Game night starts in 1 hour in 🔊 [voice channel]. See you there!",
  "⚠️ Reminder: please keep #general on topic. Memes go in #memes!",
  "✨ New emojis just dropped. Go try them out!",
  "🗳️ Quick poll: what event should we do next? Vote below!",
  "💜 Thanks to everyone who boosted the server this month!",
  "🔧 The bot is back online. Thanks for waiting!",
  "📌 New here? Start with #rules and grab your roles in #roles.",
];

export const discordAnnouncementTemplates: BlogPost = {
  slug: "discord-announcement-templates",
  title: "Discord Announcement Templates (Copy and Paste)",
  metaTitle: "Discord Announcement Templates: Copy and Paste (2026)",
  description:
    "Copy-and-paste Discord announcement templates for server updates, events, giveaways, rule changes and more, plus how to format them and set up an announcement channel.",
  tagline: "Updates, events, giveaways & more",
  icon: "chat",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  readingMinutes: 7,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "How do I make an announcement channel in Discord?",
      answer:
        "Turn on Community in Server Settings, then create a new channel and choose the Announcement type. On servers without Community, make a normal text channel called #announcements and stop @everyone from sending messages in its permissions.",
    },
    {
      question: "Should I use @everyone or @here in announcements?",
      answer:
        "Use @everyone only for big news everyone needs to see, because it pings every member. Use @here for time-sensitive messages meant for people who are online now. For everything else, ping an opt-in role like @Announcements.",
    },
    {
      question: "How do I make big text in a Discord announcement?",
      answer:
        "Start a line with # for a big header, ## for a medium one or ### for a small one. Start a line with -# for small gray subtext. For even bigger text made of emojis, use a big text generator.",
    },
    {
      question: "How do I show event times in each member's time zone?",
      answer:
        "Use a Discord timestamp like <t:1767225600:F>. Discord shows it in every reader's own time zone. A timestamp generator makes the code for you.",
    },
    {
      question: "What does Publish do in an announcement channel?",
      answer:
        "In Community servers, Publish sends your announcement to every other server that follows your announcement channel. It shows up in their chosen channel as a crossposted message.",
    },
    {
      question: "Can I edit an announcement after posting it?",
      answer:
        "Yes. Hover over the message and click Edit (or long-press it on mobile). Editing doesn't ping anyone again, so post a new message if the change is important.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/discord-announcement-templates.webp"
        alt="Discord #announcements channel with a Game Night announcement from an admin showing date, voice channel and prizes, plus Server Update and Giveaway announcement templates and an @everyone ping"
        href="/discord-big-text"
        label="Discord Big Text"
        priority
      />

      <p>
        A good announcement gets read. A messy one gets muted. The difference is usually just formatting: a
        clear title, the key details on their own lines, and only the pings that are really needed.
      </p>
      <p>
        Below are copy-and-paste Discord announcement templates for the posts servers make most: updates,
        events, giveaways, rule changes and more. Replace the parts in <code>[brackets]</code>, paste the text
        into Discord, and the headers and formatting appear automatically.
      </p>

      <h2 id="templates">Discord Announcement Templates</h2>
      {templates.map((template) => (
        <div key={template.name}>
          <h3>{template.name}</h3>
          <p>{template.note}</p>
          <CopyBlock text={template.text} label={`${template.name} template`} />
        </div>
      ))}

      <h2 id="quick">Quick One-Line Announcements</h2>
      <p>Not everything needs a big post. Tap a line to copy it:</p>
      <CopyLineList items={quickLines} />
      <p>
        Asking members to vote? Use Discord&apos;s built-in polls: see our guide on{" "}
        <Link href="/blog/how-to-make-a-poll-in-discord">how to make a poll in Discord</Link>.
      </p>

      <h2 id="formatting">How to Format a Discord Announcement</h2>
      <p>The templates use Discord&apos;s built-in Markdown. Here&apos;s what each part does:</p>
      <ul>
        <li>
          <code># Title</code>, <code>## Title</code>, <code>### Title</code>: big, medium and small headers.
        </li>
        <li>
          <code>**text**</code>: <strong>bold</strong>, for the details people scan for.
        </li>
        <li>
          <code>- item</code> or <code>1. item</code>: bullet and numbered lists.
        </li>
        <li>
          <code>&gt; text</code>: a quote block, good for side notes.
        </li>
        <li>
          <code>-# text</code>: small gray subtext, perfect for a footer line.
        </li>
      </ul>
      <p>
        See every option in our <Link href="/discord-text-formatting">Discord text formatting</Link> guide.
        For a title that really stands out, make one with the{" "}
        <Link href="/discord-big-text">Discord big text generator</Link>, or add color with{" "}
        <Link href="/blog/discord-colored-text">colored text</Link>.
      </p>
      <p>
        <strong>Event times:</strong> instead of writing &ldquo;8 PM EST&rdquo;, use a Discord timestamp so
        every member sees the time in their own time zone. Make one in seconds with our{" "}
        <Link href="/discord-timestamp-generator">Discord timestamp generator</Link>.
      </p>

      <h2 id="pings">@everyone, @here or a Role Ping?</h2>
      <ul>
        <li>
          <strong>@everyone</strong> pings every member, online or not. Save it for big news like major
          updates or events.
        </li>
        <li>
          <strong>@here</strong> only pings members who are online right now. Use it for things happening
          soon, like &ldquo;game night starts in 10 minutes&rdquo;.
        </li>
        <li>
          <strong>A notification role</strong> like <code>@Announcements</code> or <code>@Events</code> pings
          only people who chose to get those pings. This is the friendliest option for regular posts.
        </li>
      </ul>
      <p>
        Too many <code>@everyone</code> pings is the fastest way to get your server muted. Set up opt-in roles
        with our guide on <Link href="/blog/how-to-make-roles-in-discord">how to make roles in Discord</Link>,
        and let members pick them in <code>#roles</code>.
      </p>

      <h2 id="channel">How to Set Up an Announcement Channel</h2>
      <h3>Option 1: A read-only text channel (any server)</h3>
      <ol>
        <li>
          Create a text channel called <code>#announcements</code>.
        </li>
        <li>
          Open the channel&apos;s settings (the gear icon) and go to <strong>Permissions</strong>.
        </li>
        <li>
          Select <code>@everyone</code> and turn off <strong>Send Messages</strong>.
        </li>
        <li>Give your staff role permission to send messages there.</li>
      </ol>
      <h3>Option 2: A real Announcement channel (Community servers)</h3>
      <ol>
        <li>
          Turn on Community in <strong>Server Settings → Enable Community</strong>.
        </li>
        <li>
          Create a channel and choose the <strong>Announcement</strong> type.
        </li>
        <li>
          After posting, click <strong>Publish</strong> to send the post to every server that follows your
          channel.
        </li>
      </ol>
      <p>
        Members of other servers can click <strong>Follow</strong> on your Announcement channel to get your
        posts in their own server, which is handy for game, bot and creator communities.
      </p>

      <h2 id="tips">Tips for Announcements People Actually Read</h2>
      <ul>
        <li>
          <strong>Put the point first.</strong> The title and first line should say what&apos;s happening.
        </li>
        <li>
          <strong>Keep details on their own lines.</strong> Date, time, place and prize are what people look
          for.
        </li>
        <li>
          <strong>One announcement, one topic.</strong> Two short posts beat one long one.
        </li>
        <li>
          <strong>Use a few emojis, not twenty.</strong> One per line is plenty to guide the eye.
        </li>
        <li>
          <strong>Ping less.</strong> Use roles for regular news, and save <code>@everyone</code> for big
          moments.
        </li>
        <li>
          <strong>Keep the same style.</strong> A consistent header and footer makes your posts easy to
          recognize.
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
          <Link href="/blog/how-to-make-a-poll-in-discord">How to make a poll in Discord</Link>: let members
          vote with built-in polls
        </li>
        <li>
          <Link href="/blog/how-to-make-a-discord-server">How to make a Discord server</Link>: the full setup
          guide
        </li>
        <li>
          <Link href="/blog/discord-welcome-message-ideas">Discord welcome message ideas</Link>: greetings for
          new members
        </li>
        <li>
          <Link href="/blog/discord-server-rules-template">Discord server rules template</Link>: rules to copy
        </li>
        <li>
          <Link href="/discord-big-text">Discord big text generator</Link>: big titles for announcements
        </li>
        <li>
          <Link href="/discord-timestamp-generator">Discord timestamp generator</Link>: event times in every
          member&apos;s time zone
        </li>
        <li>
          <Link href="/">Discord font generator</Link>: fancy fonts for titles and channel names
        </li>
      </ul>
    </>
  ),
};
