import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { CopyBlock, CopyLineList } from "@/components/ServerLayouts";
import type { BlogPost } from ".";

/** Event location, what it's for, how it starts. */
const locationRows = [
  [
    "Voice Channel",
    "Game nights, hangouts, watch parties, study sessions",
    "Someone with permission clicks Start Event",
  ],
  [
    "Stage Channel",
    "Talks, Q&As, AMAs and town halls where a few people speak and everyone else listens (Community servers)",
    "Someone with permission clicks Start Event",
  ],
  [
    "Somewhere Else",
    "Anything outside Discord: a stream link, a game server, a meetup address",
    "Starts and ends by itself at the times you set",
  ],
] as const;

/** Event form fields and limits. */
const fieldRows = [
  ["Topic", "The event name, up to 100 characters"],
  ["Start date and time", "Shown to every member in their own time zone"],
  ["End time", "Optional for voice and stage events, required for Somewhere Else"],
  ["Repeat", "Does not repeat, weekly, every other week, monthly, yearly or every weekday"],
  ["Description", "Up to 1,000 characters, with Markdown like bold and links"],
  ["Cover image", "Optional banner; a wide image of at least 800 × 320 pixels works best"],
] as const;

const eventIdeas = [
  {
    name: "Gaming",
    items: [
      "🎮 Friday Game Night",
      "🏆 Monthly Tournament: 1v1 Bracket",
      "🆕 New Game Launch Party",
      "🎯 Ranked Grind Session",
      "🧩 Co-op Campaign Night",
    ],
  },
  {
    name: "Community",
    items: [
      "🎬 Movie Night (Watch Party)",
      "🎤 Karaoke Night",
      "🎨 Art Showcase and Feedback",
      "📚 Silent Study Session",
      "☕ Weekly Chill Hangout",
    ],
  },
  {
    name: "Talks and announcements",
    items: [
      "❓ Ask the Mods: Open Q&A",
      "📢 Server Town Hall",
      "🎙️ Guest AMA",
      "🎁 Live Giveaway Draw",
      "🎂 Server Birthday Party",
    ],
  },
] as const;

const eventAnnouncement = `## 🎉 Game Night This Friday!
Join us in **🔊 Game Night** for a few rounds of [game name].

📅 **When:** <t:1798830000:F> (<t:1798830000:R>)
📍 **Where:** 🔊 Game Night voice channel
🎁 **Bonus:** winner picks next week's game

Click **Interested** on the event to get a reminder 🔔
[paste your event link here]
-# @everyone · Everyone welcome, no experience needed 💜`;

export const createEventsInDiscord: BlogPost = {
  slug: "how-to-create-events-in-discord",
  title: "How to Create Events in Discord (Scheduled Events Guide)",
  metaTitle: "How to Create Events in Discord: Step-by-Step (2026)",
  description:
    "Create scheduled events in Discord on PC and mobile: voice, stage and external events, repeating events, cover images, reminders, permissions, editing and canceling, plus event ideas to copy.",
  tagline: "Schedule, share & start server events",
  icon: "chat",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  readingMinutes: 8,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "How do I create an event in Discord?",
      answer:
        "Click your server name at the top left and choose Create Event. Pick where it happens (a voice channel, a stage channel or somewhere else), set the topic, date and time, add a description and click Create Event.",
    },
    {
      question: "Why can't I create an event in Discord?",
      answer:
        "You need the Create Events permission in that server, and for voice or stage events you also need permission to manage or join that channel. Ask an admin to turn it on for your role, or update your Discord app.",
    },
    {
      question: "Do Discord events start automatically?",
      answer:
        "Events set to Somewhere Else start and end on their own at the times you set. Voice and stage events need someone with permission to click Start Event when it's time.",
    },
    {
      question: "Can I make a repeating event in Discord?",
      answer:
        "Yes. In the event form, open the repeat option and choose weekly, every other week, monthly, yearly or every weekday. You can still edit or cancel a single date later.",
    },
    {
      question: "Do members get notified about events?",
      answer:
        "Members who click Interested get a notification when the event starts. Everyone else can see upcoming events at the top of the channel list, so share the event link in an announcement to reach more people.",
    },
    {
      question: "Can I create events in a DM or group chat?",
      answer:
        "No. Scheduled events only work in servers. For a group chat, post the time with a Discord timestamp so everyone sees it in their own time zone.",
    },
    {
      question: "What time zone do Discord events use?",
      answer:
        "Each member sees the event time converted to their own time zone automatically, so you don't need to list several time zones.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/how-to-create-events-in-discord.webp"
        alt="Discord scheduled event card for Friday Game Night at 8:00 PM in the Game Night voice channel, with 24 interested, Interested and Share buttons, and a 2 Events tab above it"
        href="/discord-timestamp-generator"
        label="Discord Timestamp Generator"
        priority
      />

      <p>
        Game nights, movie nights, Q&amp;As, tournaments: events are what turn a quiet server into an active
        community. Discord has a built-in <strong>scheduled events</strong> tool, so members can see
        what&apos;s coming up, click Interested and get a reminder when it starts.
      </p>
      <p>
        This guide shows how to create an event in Discord on desktop and mobile, what each event type is for,
        how to make repeating events, how starting and ending works, and how to get more people to show up.
        You can also copy event ideas and an announcement template.
      </p>

      <h2 id="quick-answer">Quick Answer</h2>
      <p>
        Click your <strong>server name</strong> at the top left and choose <strong>Create Event</strong>. Pick
        a location (voice channel, stage channel or somewhere else), fill in the topic, date and time, add a
        description and cover image if you like, then click <strong>Create Event</strong>. Share the event
        link so members can click <strong>Interested</strong>.
      </p>

      <h2 id="pc">How to Create an Event on PC (Windows, Mac and Browser)</h2>
      <ol>
        <li>Open your server.</li>
        <li>
          Click the <strong>server name</strong> at the top left and choose <strong>Create Event</strong>. You
          can also click <strong>Events</strong> at the top of the channel list, then{" "}
          <strong>Create Event</strong>.
        </li>
        <li>
          Choose <strong>where</strong> the event happens: a voice channel, a stage channel or{" "}
          <strong>Somewhere Else</strong> (then type a location or link). Click <strong>Next</strong>.
        </li>
        <li>
          Fill in the <strong>topic</strong>, <strong>start date and time</strong>, and an end time if you
          want one.
        </li>
        <li>
          Choose whether the event <strong>repeats</strong>, then add a <strong>description</strong> and a{" "}
          <strong>cover image</strong>.
        </li>
        <li>
          Click <strong>Next</strong>, check the preview, then click <strong>Create Event</strong>.
        </li>
        <li>
          Copy the <strong>event link</strong> Discord shows you and share it in your announcements channel.
        </li>
      </ol>

      <h2 id="mobile">How to Create an Event on Mobile (iPhone and Android)</h2>
      <ol>
        <li>Open your server in the Discord app.</li>
        <li>
          Tap the <strong>server name</strong> at the top, then tap <strong>Events</strong> (or{" "}
          <strong>Create Event</strong>).
        </li>
        <li>Choose the location, then enter the topic, date, time and description.</li>
        <li>
          Tap <strong>Next</strong>, review the event and tap <strong>Create Event</strong>.
        </li>
      </ol>
      <p>
        Don&apos;t see the option? You&apos;re probably missing the permission. See{" "}
        <a href="#permissions">who can create events</a> below.
      </p>

      <h2 id="types">Event Types: Voice, Stage or Somewhere Else</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Location</th>
              <th scope="col">Best for</th>
              <th scope="col">How it starts</th>
            </tr>
          </thead>
          <tbody>
            {locationRows.map(([location, bestFor, starts]) => (
              <tr key={location}>
                <td>
                  <strong>{location}</strong>
                </td>
                <td>{bestFor}</td>
                <td>{starts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <strong>Tip:</strong> for talks with lots of listeners, a stage channel keeps things tidy, since only
        speakers can talk and listeners raise a hand to join in. Stage channels need Community turned on,
        which our guide on <Link href="/blog/how-to-make-a-discord-server">how to make a Discord server</Link>{" "}
        explains.
      </p>

      <h2 id="fields">Event Details and Limits</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Field</th>
              <th scope="col">What to know</th>
            </tr>
          </thead>
          <tbody>
            {fieldRows.map(([field, info]) => (
              <tr key={field}>
                <td>
                  <strong>{field}</strong>
                </td>
                <td>{info}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        A good cover image makes your event stand out in the list. Keep the important part in the middle,
        because Discord crops the edges in some places. Our guide to the{" "}
        <Link href="/blog/discord-server-banner-and-icon">Discord server banner and icon</Link> has tips for
        making simple, readable banners.
      </p>

      <h2 id="repeat">How to Make a Repeating Event</h2>
      <p>
        For a weekly game night or a monthly town hall, you don&apos;t need to create a new event every time.
        In the event form, open the <strong>repeat</strong> menu (it may say <strong>Does not repeat</strong>)
        and pick how often it happens, such as <strong>Weekly on Friday</strong>.
      </p>
      <p>
        Members see the next date in the event list. If one date doesn&apos;t work, you can edit or cancel
        just that one, or change every future event at once.
      </p>

      <h2 id="interested">How Members Find Events and Get Reminders</h2>
      <ul>
        <li>
          <strong>Events list:</strong> upcoming events show at the top of the channel list, with a count like
          &ldquo;2 Events&rdquo;. Click it to see them all.
        </li>
        <li>
          <strong>Interested:</strong> members click <strong>Interested</strong> on an event to get a
          notification when it starts. You can see how many people are interested, which helps you plan.
        </li>
        <li>
          <strong>Live events:</strong> when an event starts, it&apos;s highlighted in the channel list so
          people can jump straight in.
        </li>
        <li>
          <strong>Time zones:</strong> everyone sees the start time in their own time zone automatically.
        </li>
      </ul>

      <h2 id="start-end">How to Start, End, Edit or Cancel an Event</h2>
      <ul>
        <li>
          <strong>Start:</strong> for voice and stage events, open the Events list when it&apos;s time and
          click <strong>Start Event</strong>. Interested members are notified. Somewhere Else events start on
          their own.
        </li>
        <li>
          <strong>End:</strong> click <strong>End Event</strong> in the Events list, or let it end at the end
          time if you set one. Voice events can also end once everyone has left the channel.
        </li>
        <li>
          <strong>Edit:</strong> open the event, click the three dots and choose <strong>Edit Event</strong>{" "}
          to change the time, description or image.
        </li>
        <li>
          <strong>Cancel:</strong> use the same menu and choose <strong>Cancel Event</strong>. Post a quick
          note in your announcements so nobody shows up to an empty channel.
        </li>
      </ul>

      <h2 id="permissions">Who Can Create Events (Permissions)</h2>
      <ul>
        <li>
          <strong>Create Events:</strong> lets a member create events and edit or cancel their own.
        </li>
        <li>
          <strong>Manage Events:</strong> lets a member edit, start or cancel anyone&apos;s events. Give this
          to your mods or event team.
        </li>
        <li>
          <strong>Channel permissions:</strong> to host in a voice or stage channel, the member also needs to
          be able to see and join that channel.
        </li>
      </ul>
      <p>
        A tidy way to run it: make an <strong>Event Host</strong> role with Create Events, and keep Manage
        Events for staff. Our guide on{" "}
        <Link href="/blog/how-to-make-roles-in-discord">how to make roles in Discord</Link> shows where these
        switches are.
      </p>

      <h2 id="ideas">Discord Event Ideas to Copy</h2>
      <p>Need an idea for your next event? Tap a name to copy it into the topic field:</p>
      {eventIdeas.map((group) => (
        <div key={group.name}>
          <h3>{group.name}</h3>
          <CopyLineList items={group.items} />
        </div>
      ))}
      <p>
        Not sure which one your members want? Let them choose with a{" "}
        <Link href="/blog/how-to-make-a-poll-in-discord">Discord poll</Link> first.
      </p>

      <h2 id="announce">Event Announcement Template</h2>
      <p>
        Creating the event is only half the job. Announce it so people actually see it. Copy this template,
        swap in your details and paste your event link at the bottom:
      </p>
      <CopyBlock text={eventAnnouncement} label="Event announcement template" />
      <p>
        The <code>&lt;t:…:F&gt;</code> codes are Discord timestamps: they show the date and a live countdown
        in each reader&apos;s own time zone. Make your own with our{" "}
        <Link href="/discord-timestamp-generator">Discord timestamp generator</Link>, and find more ready-made
        posts in our <Link href="/blog/discord-announcement-templates">Discord announcement templates</Link>.
      </p>

      <h2 id="tips">Tips to Get More People to Show Up</h2>
      <ul>
        <li>
          <strong>Schedule a few days ahead.</strong> It gives members time to click Interested and plan.
        </li>
        <li>
          <strong>Pick the right time.</strong> Check when your server is busiest, and stick to a regular slot
          for repeating events.
        </li>
        <li>
          <strong>Announce it twice.</strong> Once when you create it, and again an hour before it starts.
        </li>
        <li>
          <strong>Use a clear topic and cover image.</strong> &ldquo;🎮 Friday Game Night&rdquo; tells people
          more than &ldquo;Event&rdquo;.
        </li>
        <li>
          <strong>Start on time.</strong> If people join and nothing happens, they won&apos;t come back next
          week.
        </li>
        <li>
          <strong>Make a ping role.</strong> An opt-in &ldquo;Events&rdquo; role lets you notify only people
          who want event pings, instead of @everyone.
        </li>
      </ul>

      <h2 id="fixes">Discord Event Problems and Fixes</h2>
      <ul>
        <li>
          <strong>No Create Event option:</strong> you need the Create Events permission. Ask an admin.
        </li>
        <li>
          <strong>Can&apos;t pick a channel:</strong> you need access to that voice or stage channel, or the
          channel is private.
        </li>
        <li>
          <strong>No Stage Channel option:</strong> stage channels need Community turned on in Server
          Settings.
        </li>
        <li>
          <strong>Members didn&apos;t get a reminder:</strong> only members who clicked Interested are
          notified, and only if they haven&apos;t muted the server&apos;s notifications.
        </li>
        <li>
          <strong>The time looks wrong:</strong> Discord uses each person&apos;s device time zone, so check
          the time zone setting on your own device.
        </li>
      </ul>
    </>
  ),
  outro: (
    <>
      <h2>Keep Building Your Server</h2>
      <ul>
        <li>
          <Link href="/blog/discord-announcement-templates">Discord announcement templates</Link>: event,
          giveaway and update posts to copy
        </li>
        <li>
          <Link href="/blog/how-to-make-a-poll-in-discord">How to make a poll in Discord</Link>: let members
          vote on the next event
        </li>
        <li>
          <Link href="/blog/how-to-make-roles-in-discord">How to make roles in Discord</Link>: event host and
          ping roles
        </li>
        <li>
          <Link href="/blog/how-to-make-a-discord-server">How to make a Discord server</Link>: the full setup
          guide
        </li>
        <li>
          <Link href="/discord-timestamp-generator">Discord timestamp generator</Link>: show event times in
          every time zone
        </li>
      </ul>
    </>
  ),
};
