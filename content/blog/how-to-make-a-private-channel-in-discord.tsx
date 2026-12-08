import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { CopyChipRow } from "@/components/ServerLayouts";
import type { BlogPost } from ".";

/** What you want, and the permission setting that does it. */
const cheatSheet = [
  ["Hide a channel from everyone except one role", "@everyone: View Channel ❌ · role: View Channel ✅"],
  ["Hide a channel from one role only", "That role: View Channel ❌"],
  ["Let people read but not type", "@everyone: Send Messages ❌ (View Channel stays on)"],
  ["Give one person access", "Add the member: View Channel ✅"],
  ["Make a whole category private", "Set it on the category, then sync its channels"],
  ["Private voice room", "@everyone: View Channel ❌ or Connect ❌ · role: Connect ✅"],
] as const;

const privateNames = [
  "🔒・staff-chat",
  "🛡️・mod-logs",
  "📋・admin-notes",
  "💎・booster-lounge",
  "⭐・vip-chat",
  "🎨・art-team",
  "🔊 Staff Meeting",
  "🔊 Private Room",
];

export const makePrivateChannelInDiscord: BlogPost = {
  slug: "how-to-make-a-private-channel-in-discord",
  title: "How to Make a Private Channel in Discord (PC & Mobile)",
  metaTitle: "How to Make a Private Channel in Discord (2026 Guide)",
  description:
    "Make a private text or voice channel in Discord on PC and mobile, choose exactly who can see it, make an existing channel or category private, and fix access problems.",
  tagline: "Hide channels, pick who sees them",
  icon: "chat",
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  readingMinutes: 8,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "How do I make a private channel in Discord?",
      answer:
        "Click the + next to a category, pick Text or Voice, name the channel and turn on Private Channel. Then choose the roles or members who should see it and click Create Channel.",
    },
    {
      question: "Why can someone still see my private channel?",
      answer:
        "They either have the Administrator permission, which ignores channel privacy, or one of their roles is allowed to view the channel. Check their roles, and check the member list in the channel's Permissions settings.",
    },
    {
      question: "Can the server owner see private channels?",
      answer:
        "Yes. The server owner and anyone with the Administrator permission can see every channel, even private ones. You can't hide a channel from them.",
    },
    {
      question: "How do I make an existing channel private?",
      answer:
        "Open the channel's settings (the gear icon), go to Permissions and turn on Private Channel. Then add the roles or members who should keep access and save.",
    },
    {
      question: "What does the lock icon next to a channel mean?",
      answer:
        "It shows that the channel is private: only certain roles or members can see it. You only see the lock on private channels you have access to.",
    },
    {
      question: "Can I make a private channel on Discord mobile?",
      answer:
        "Yes. Tap the + next to a category, choose Text or Voice, turn on Private Channel, pick who can access it and tap Create. It works the same on iPhone and Android.",
    },
    {
      question: "Do bots need access to private channels?",
      answer:
        "Yes. A bot can only read and post in a private channel if its role is allowed to view it. Add the bot's role to the channel the same way you add any other role.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/how-to-make-a-private-channel-in-discord.webp"
        alt="Discord Create Channel dialog for staff-chat with the Private Channel switch turned on and access given to the Admin and Moderator roles and a member named Alex, next to a STAFF category with locked staff-chat and mod-logs channels"
        href="/discord-symbols"
        label="Discord Symbols"
        priority
      />

      <p>
        Every Discord server eventually needs a channel that not everyone can see: a place for moderators to
        talk, a lounge for boosters, or a room for a small team. Discord calls these{" "}
        <strong>private channels</strong>, and you can set one up in under a minute.
      </p>
      <p>
        This guide shows you how to make a private text or voice channel on desktop and mobile, how to choose
        exactly who gets in, and how to make an existing channel or a whole category private. It also explains
        how Discord&apos;s permissions decide who can see what, so you can fix it when someone sees a channel
        they shouldn&apos;t, or can&apos;t see one they should.
      </p>

      <h2 id="quick-answer">Quick Answer</h2>
      <p>
        Click the <strong>+</strong> next to a category, choose <strong>Text</strong> or{" "}
        <strong>Voice</strong>, name the channel and switch on <strong>Private Channel</strong>. Click{" "}
        <strong>Next</strong>, tick the roles or members who should have access, then click{" "}
        <strong>Create Channel</strong>. Everyone else won&apos;t see the channel at all.
      </p>
      <p>
        You need to be the server owner or have the <strong>Manage Channels</strong> permission to do this.
      </p>

      <h2 id="pc">How to Make a Private Channel on PC (Windows, Mac and Browser)</h2>
      <ol>
        <li>
          Open your server and hover over the category where the channel should go. Click the{" "}
          <strong>+</strong> next to the category name. (No categories? Click the server name at the top left
          and choose <strong>Create Channel</strong>.)
        </li>
        <li>
          Choose the channel type: <strong>Text</strong> for chat or <strong>Voice</strong> for calls.
        </li>
        <li>Type a channel name.</li>
        <li>
          Switch on <strong>Private Channel</strong> and click <strong>Next</strong>.
        </li>
        <li>
          Tick the <strong>roles</strong> and <strong>members</strong> who should be able to see the channel.
          You can search for names in the box at the top.
        </li>
        <li>
          Click <strong>Create Channel</strong>. A small lock icon appears next to its name.
        </li>
      </ol>
      <p>
        <strong>Tip:</strong> add roles rather than individual people whenever you can. If you give the
        channel to a &ldquo;Moderator&rdquo; role, every new moderator gets access automatically when you give
        them the role.
      </p>

      <h2 id="mobile">How to Make a Private Channel on Mobile (iPhone and Android)</h2>
      <ol>
        <li>Open the server in the Discord app.</li>
        <li>
          Tap the <strong>+</strong> next to a category name, or tap the server name and choose{" "}
          <strong>Create Channel</strong>.
        </li>
        <li>
          Pick <strong>Text</strong> or <strong>Voice</strong> and enter a name.
        </li>
        <li>
          Turn on <strong>Private Channel</strong>.
        </li>
        <li>Choose the roles and members who should have access.</li>
        <li>
          Tap <strong>Create</strong>.
        </li>
      </ol>

      <h2 id="existing">How to Make an Existing Channel Private</h2>
      <p>Already have the channel? You don&apos;t need to make a new one:</p>
      <ol>
        <li>
          Hover over the channel and click the <strong>gear icon</strong> (Edit Channel). On mobile,
          long-press the channel and tap <strong>Edit Channel</strong>.
        </li>
        <li>
          Open <strong>Permissions</strong>.
        </li>
        <li>
          Switch on <strong>Private Channel</strong>.
        </li>
        <li>
          Click <strong>Add members or roles</strong> and pick who should keep access.
        </li>
        <li>
          Click <strong>Save Changes</strong>.
        </li>
      </ol>
      <p>
        Behind the scenes, this does the same thing as the manual method below: it stops{" "}
        <code>@everyone</code> from viewing the channel and allows the roles and members you picked.
      </p>

      <h2 id="category">How to Make a Whole Category Private</h2>
      <p>
        If you have several channels that should be hidden from the same people, such as a full staff area,
        make the <strong>category</strong> private instead of each channel one by one.
      </p>
      <ol>
        <li>
          Right-click the category name and choose <strong>Edit Category</strong>.
        </li>
        <li>
          Open <strong>Permissions</strong>, turn on <strong>Private Category</strong> and add the roles who
          should see it.
        </li>
        <li>
          Click <strong>Save Changes</strong>.
        </li>
      </ol>
      <p>
        Channels inside the category that are <strong>synced</strong> to it follow the same permissions. New
        channels you create inside a private category start out synced, so they&apos;re private too.
      </p>
      <p>
        <strong>Watch out:</strong> when you drag a channel into a category, Discord may ask whether to sync
        its permissions. Syncing replaces the channel&apos;s own settings with the category&apos;s, so if the
        channel had special access rules, set them again afterwards.
      </p>

      <h2 id="how-it-works">How Private Channels Actually Work</h2>
      <p>
        A private channel is just a normal channel with one permission changed: <strong>View Channel</strong>.
        Knowing these four rules will save you most of the headaches:
      </p>
      <ol>
        <li>
          <strong>
            <code>@everyone</code> is the base.
          </strong>{" "}
          Every member has the <code>@everyone</code> role. Turning off View Channel for{" "}
          <code>@everyone</code> hides the channel from everybody by default.
        </li>
        <li>
          <strong>Allowed roles add access back.</strong> If any of a member&apos;s roles is allowed to view
          the channel, they can see it, even if another of their roles is denied.
        </li>
        <li>
          <strong>Member settings beat role settings.</strong> A rule set for one specific person wins over
          their roles. Use this for one-off exceptions.
        </li>
        <li>
          <strong>Administrators see everything.</strong> The server owner and anyone with the Administrator
          permission ignore channel privacy completely.
        </li>
      </ol>

      <h3>Permission cheat sheet</h3>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">What you want</th>
              <th scope="col">Setting in the channel&apos;s Permissions</th>
            </tr>
          </thead>
          <tbody>
            {cheatSheet.map(([goal, setting]) => (
              <tr key={goal}>
                <td>{goal}</td>
                <td>{setting}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <strong>Private vs read-only:</strong> a private channel is hidden. A read-only channel, like{" "}
        <code>#rules</code> or <code>#announcements</code>, is visible to everyone, but only staff can post
        there. Our guide to{" "}
        <Link href="/blog/discord-announcement-templates">Discord announcement templates</Link> shows how to
        set up a read-only announcement channel.
      </p>

      <h2 id="ideas">Private Channel Ideas for Your Server</h2>
      <ul>
        <li>
          <strong>Staff chat and mod logs.</strong> A private category only your Admin and Moderator roles can
          see, for discussing reports and keeping bot logs.
        </li>
        <li>
          <strong>Booster or VIP lounge.</strong> Discord gives everyone who boosts your server the{" "}
          <strong>Server Booster</strong> role automatically, so you can give that role access to a thank-you
          channel.
        </li>
        <li>
          <strong>Members-only area.</strong> Hide most channels from <code>@everyone</code> and give access
          to a &ldquo;Member&rdquo; role once people have read the rules. New arrivals then only see{" "}
          <code>#welcome</code> and <code>#rules</code> at first.
        </li>
        <li>
          <strong>Team rooms.</strong> Separate private channels for your event team, artists or game squads.
        </li>
        <li>
          <strong>Private voice room.</strong> A voice channel only a small group can join, for meetings or
          late-night calls.
        </li>
      </ul>
      <p>Need names for them? Tap one to copy:</p>
      <CopyChipRow items={privateNames} />
      <p>
        Find more dividers and decorations on our <Link href="/discord-symbols">Discord symbols</Link> page,
        and set up the roles you need with our guide on{" "}
        <Link href="/blog/how-to-make-roles-in-discord">how to make roles in Discord</Link>.
      </p>

      <h2 id="test">Test It: View Server As Role</h2>
      <p>
        Don&apos;t guess whether your private channel is set up right. Discord lets you see the server through
        a role&apos;s eyes:
      </p>
      <ol>
        <li>
          Go to <strong>Server Settings → Roles</strong> and open a role, for example <code>@everyone</code>{" "}
          or Member.
        </li>
        <li>
          Click <strong>View Server As Role</strong>.
        </li>
        <li>
          Check the channel list. Your private channel should be missing. Click the banner at the top to exit.
        </li>
      </ol>

      <h2 id="fixes">Private Channel Problems and Fixes</h2>
      <ul>
        <li>
          <strong>Someone can still see the channel.</strong> They have the Administrator permission, or one
          of their roles is allowed to view it. Remember: any role that allows access wins.
        </li>
        <li>
          <strong>Someone who should see it can&apos;t.</strong> Their role isn&apos;t on the channel&apos;s
          access list, or a rule set for them personally denies View Channel. Add their role, or remove the
          personal rule.
        </li>
        <li>
          <strong>The bot stopped working in the channel.</strong> Bots need View Channel too. Add the
          bot&apos;s role to the channel.
        </li>
        <li>
          <strong>A channel became private (or public) after moving it.</strong> It was synced to its new
          category. Open the channel&apos;s Permissions and set them again.
        </li>
        <li>
          <strong>No Private Channel switch.</strong> You&apos;re missing the Manage Channels permission. Ask
          the server owner or an admin.
        </li>
      </ul>
      <p>
        <strong>Need a quick private chat instead?</strong> Inside any channel, you can start a{" "}
        <strong>private thread</strong> and invite specific people to it. It&apos;s handy for short side
        conversations that don&apos;t need a permanent channel.
      </p>
    </>
  ),
  outro: (
    <>
      <h2>Keep Building Your Server</h2>
      <ul>
        <li>
          <Link href="/blog/how-to-set-up-automod-in-discord">How to set up AutoMod in Discord</Link>: block
          spam, scams and bad words automatically
        </li>
        <li>
          <Link href="/blog/how-to-make-a-discord-server">How to make a Discord server</Link>: the full setup
          guide
        </li>
        <li>
          <Link href="/blog/how-to-make-roles-in-discord">How to make roles in Discord</Link>: create the
          roles that get access
        </li>
        <li>
          <Link href="/blog/discord-server-rules-template">Discord server rules template</Link>: rules to post
          before members get access
        </li>
        <li>
          <Link href="/blog/aesthetic-discord-server-layout-ideas">
            Aesthetic Discord server layout ideas
          </Link>
          : channels and categories to copy
        </li>
        <li>
          <Link href="/discord-symbols">Discord symbols</Link>: dividers and icons for channel names
        </li>
      </ul>
    </>
  ),
};
