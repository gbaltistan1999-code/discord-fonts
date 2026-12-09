import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { CopyBlock, CopyLineList } from "@/components/ServerLayouts";
import type { BlogPost } from ".";

/** Discord poll limits. */
const limitRows = [
  ["Question", "Up to 300 characters"],
  ["Answers", "Up to 10, each up to 55 characters"],
  ["Emoji per answer", "One, optional (custom server emojis work too)"],
  ["Duration", "Chosen when you post, from 1 hour to several days"],
  ["Multiple answers", "Optional: let people pick more than one"],
] as const;

const pollIdeas = [
  {
    name: "Server and community",
    items: [
      "What should our next event be? 🎉",
      "Which new channel should we add? 💬",
      "What time works best for game night? ⏰",
      "How did you find this server? 🔍",
      "Should we add a new emoji? Pick your favorite! 😸",
    ],
  },
  {
    name: "Fun and icebreakers",
    items: [
      "Cats or dogs? 🐱🐶",
      "Pineapple on pizza: yes or no? 🍍",
      "Morning person or night owl? 🌙",
      "Best snack for a movie night? 🍿",
      "If you could live in any game world, which one? 🗺️",
    ],
  },
  {
    name: "Gaming",
    items: [
      "What should we play this weekend? 🎮",
      "Which map should we run next? 🗺️",
      "Ranked or casual tonight? 🏆",
      "Best game of the year so far? ⭐",
      "Who's in for a tournament? ⚔️",
    ],
  },
] as const;

const reactionPoll = `## 🗳️ Poll: What should our next event be?

🎮 — Game night
🎬 — Movie night
🎨 — Art contest
🎤 — Karaoke

React below to vote! Voting closes **[day and time]**.
-# @everyone · One vote per person, please 💜`;

export const makePollInDiscord: BlogPost = {
  slug: "how-to-make-a-poll-in-discord",
  title: "How to Make a Poll in Discord (PC & Mobile)",
  metaTitle: "How to Make a Poll in Discord: Step-by-Step (2026)",
  description:
    "Create a poll in Discord on PC and mobile with the built-in poll tool: add answers and emojis, set the duration, allow multiple answers, see results and end polls early.",
  tagline: "Create, vote, see results & end polls",
  icon: "chat",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  readingMinutes: 7,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "How do I make a poll in Discord?",
      answer:
        "Click the + button to the left of the message box and choose Create Poll. Type a question, add up to 10 answers, pick how long it runs and click Post.",
    },
    {
      question: "Why can't I create a poll in Discord?",
      answer:
        "You're probably missing the Create Polls or Send Messages permission in that channel. Ask a server admin to turn on Create Polls for your role, or try updating your Discord app.",
    },
    {
      question: "Are Discord polls anonymous?",
      answer:
        "No. Anyone can click the vote count on an answer to see who voted for it. For anonymous voting, you need a poll bot.",
    },
    {
      question: "Can I edit a poll after posting it?",
      answer:
        "No. Once a poll is posted you can't change the question or answers. Delete it and post a new one, ideally before many people vote.",
    },
    {
      question: "Can I change my vote in a Discord poll?",
      answer:
        "Yes, until the poll ends. Click Remove Vote (or the answer again), then pick a different answer.",
    },
    {
      question: "Can I make a poll in a DM?",
      answer:
        "Yes. Polls work in direct messages and group DMs as well as server channels, using the same + button.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/how-to-make-a-poll-in-discord.webp"
        alt="Discord poll from Sam asking What should our next event be, with results Game night 48%, Movie night 27%, Art contest 15% and Karaoke 10% from 62 votes, next to the plus menu with Create Poll selected"
        href="/discord-timestamp-generator"
        label="Discord Timestamp Generator"
        priority
      />

      <p>
        Polls are the quickest way to let your community decide things together: what to play, when to meet,
        or which emoji wins. Discord has a built-in poll tool, so you don&apos;t need a bot or a pile of
        reactions anymore.
      </p>
      <p>
        This guide shows you how to make a poll in Discord on desktop and mobile, every option in the poll
        form, how to see results and end a poll early, and what to do when the poll button is missing.
        You&apos;ll also get poll questions you can copy.
      </p>

      <h2 id="quick-answer">Quick Answer</h2>
      <p>
        Click the <strong>+</strong> to the left of the message box and choose <strong>Create Poll</strong>.
        Type your question, add your answers, choose how long the poll runs and click <strong>Post</strong>.
        Members vote by clicking an answer, and Discord shows the results live.
      </p>

      <h2 id="pc">How to Make a Poll on PC (Windows, Mac and Browser)</h2>
      <ol>
        <li>Open the channel or DM where you want the poll.</li>
        <li>
          Click the <strong>+</strong> button on the left side of the message box.
        </li>
        <li>
          Choose <strong>Create Poll</strong>.
        </li>
        <li>
          Type your <strong>question</strong>.
        </li>
        <li>
          Fill in the <strong>answers</strong>. Click <strong>Add another answer</strong> for more, up to 10.
          Click the smiley next to an answer to give it an emoji.
        </li>
        <li>
          Pick a <strong>duration</strong>, and turn on <strong>Allow multiple answers</strong> if people
          should be able to choose more than one.
        </li>
        <li>
          Click <strong>Post</strong>.
        </li>
      </ol>

      <h2 id="mobile">How to Make a Poll on Mobile (iPhone and Android)</h2>
      <ol>
        <li>Open the channel or DM in the Discord app.</li>
        <li>
          Tap the <strong>+</strong> next to the message box.
        </li>
        <li>
          Tap <strong>Polls</strong> (or <strong>Create Poll</strong>).
        </li>
        <li>Enter your question and answers, then choose the duration.</li>
        <li>
          Tap <strong>Post</strong>.
        </li>
      </ol>
      <p>
        Don&apos;t see the option? Update the Discord app first. If it&apos;s still missing, check the
        permissions below.
      </p>

      <h2 id="limits">Discord Poll Options and Limits</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Option</th>
              <th scope="col">Limit</th>
            </tr>
          </thead>
          <tbody>
            {limitRows.map(([option, limit]) => (
              <tr key={option}>
                <td>
                  <strong>{option}</strong>
                </td>
                <td>{limit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Keep answers short so they fit on phone screens. An emoji at the start of each answer makes the poll
        easier to scan, for example &ldquo;🎮 Game night&rdquo; and &ldquo;🎬 Movie night&rdquo;.
      </p>

      <h2 id="results">How Voting and Results Work</h2>
      <ul>
        <li>
          <strong>Voting:</strong> members click an answer. If multiple answers are allowed, they can pick
          several, then confirm.
        </li>
        <li>
          <strong>Live results:</strong> after voting, people see the percentage and number of votes for each
          answer. The results update as more votes come in.
        </li>
        <li>
          <strong>Who voted:</strong> click the vote count on an answer to see the list of people who picked
          it. Polls are <strong>not anonymous</strong>.
        </li>
        <li>
          <strong>Changing a vote:</strong> click <strong>Remove Vote</strong> and pick again, any time before
          the poll ends.
        </li>
        <li>
          <strong>When it ends:</strong> Discord posts a short message with the winning answer, and the final
          results stay on the poll.
        </li>
      </ul>

      <h2 id="end-delete">How to End or Delete a Poll</h2>
      <p>
        <strong>End a poll early:</strong> hover over your poll, click the three dots (or long-press it on
        mobile) and choose <strong>End Poll Now</strong>. Voting closes straight away and the results are
        final.
      </p>
      <p>
        <strong>Delete a poll:</strong> open the same menu and choose <strong>Delete Message</strong>. This
        removes the poll and its votes. Moderators with Manage Messages can delete anyone&apos;s poll.
      </p>
      <p>
        Polls can&apos;t be edited after posting, so double-check spelling and answers before you click Post.
      </p>

      <h2 id="permissions">Who Can Create Polls (Permissions)</h2>
      <p>
        In servers, creating a poll needs the <strong>Create Polls</strong> permission plus{" "}
        <strong>Send Messages</strong> in that channel. It&apos;s on for everyone by default, but admins can
        change it:
      </p>
      <ul>
        <li>
          <strong>Only staff can make polls:</strong> turn off Create Polls for <code>@everyone</code> in{" "}
          <strong>Server Settings → Roles</strong>, and turn it on for your staff role.
        </li>
        <li>
          <strong>Polls only in one channel:</strong> turn Create Polls off server-wide, then allow it in the
          permissions of a <code>#polls</code> channel.
        </li>
      </ul>
      <p>
        Our guide on <Link href="/blog/how-to-make-roles-in-discord">how to make roles in Discord</Link> shows
        where these permission switches are, and{" "}
        <Link href="/blog/how-to-make-a-private-channel-in-discord">how to make a private channel</Link>{" "}
        explains how channel permissions override roles.
      </p>

      <h2 id="ideas">Discord Poll Ideas to Copy</h2>
      <p>Stuck for a question? Tap one to copy it:</p>
      {pollIdeas.map((group) => (
        <div key={group.name}>
          <h3>{group.name}</h3>
          <CopyLineList items={group.items} />
        </div>
      ))}

      <h2 id="reaction-poll">Alternative: A Reaction Poll</h2>
      <p>
        Before built-in polls, servers used emoji reactions to vote. It still works well when you want a
        styled post in an <code>#announcements</code> channel. Post this, then add each emoji as a reaction
        yourself so people can click them:
      </p>
      <CopyBlock text={reactionPoll} label="Reaction poll template" />
      <p>
        For more ready-made posts, see our{" "}
        <Link href="/blog/discord-announcement-templates">Discord announcement templates</Link>. Need
        anonymous votes, weighted votes or polls that repeat on a schedule? Those still need a poll bot.
      </p>

      <h2 id="tips">Tips for Polls People Actually Vote In</h2>
      <ul>
        <li>
          <strong>Ask one clear question.</strong> &ldquo;What should we play Friday?&rdquo; beats
          &ldquo;Thoughts on events?&rdquo;
        </li>
        <li>
          <strong>Keep it to 2–5 answers.</strong> Fewer choices get more votes and clearer winners.
        </li>
        <li>
          <strong>Pick the right duration.</strong> A few hours for quick decisions, a few days for big ones
          so everyone gets a chance.
        </li>
        <li>
          <strong>Share the result.</strong> Announce what won and act on it. People vote more when they see
          polls matter.
        </li>
        <li>
          <strong>Don&apos;t overdo it.</strong> One or two polls a week keeps them fun instead of spammy.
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
          <Link href="/blog/discord-announcement-templates">Discord announcement templates</Link>: updates,
          events and giveaways to copy
        </li>
        <li>
          <Link href="/blog/how-to-make-roles-in-discord">How to make roles in Discord</Link>: control who can
          create polls
        </li>
        <li>
          <Link href="/blog/how-to-make-a-discord-server">How to make a Discord server</Link>: the full setup
          guide
        </li>
        <li>
          <Link href="/discord-text-formatting">Discord text formatting</Link>: headers, bold and subtext for
          poll posts
        </li>
        <li>
          <Link href="/discord-timestamp-generator">Discord timestamp generator</Link>: show when voting
          closes in every time zone
        </li>
      </ul>
    </>
  ),
};
