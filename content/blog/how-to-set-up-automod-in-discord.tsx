import { BlogImage } from "@/components/BlogImage";
import Link from "next/link";
import { CopyBlock } from "@/components/ServerLayouts";
import type { BlogPost } from ".";

/** Built-in AutoMod rule, what it catches, a sensible starting response. */
const ruleRows = [
  [
    "Block Mention Spam",
    "Messages that ping lots of people at once, a common raid trick",
    "Block + alert + timeout, limit around 5–10 mentions",
  ],
  ["Block Suspected Spam Content", "Messages Discord's systems recognize as spam", "Block + alert"],
  [
    "Block Commonly Flagged Words",
    "Discord's own lists: insults and slurs, sexual content, severe profanity",
    "Block + alert; pick the lists that fit your server",
  ],
  [
    "Custom keyword rules",
    "Any words, phrases or patterns you choose",
    "Depends on the rule: block for scams, alert for borderline words",
  ],
  [
    "Block words in member profile names",
    "Bad words in usernames, display names and nicknames",
    "Alert, and hide the member's name until a mod reviews it",
  ],
] as const;

/** Keyword pattern, what it matches. */
const wildcardRows = [
  ["cat", "Only the whole word “cat”"],
  ["cat*", "Words that start with cat: cat, cats, catch"],
  ["*cat", "Words that end with cat: cat, bobcat, wildcat"],
  ["*cat*", "cat anywhere in a word: concatenate, scatter"],
  ["free nitro", "That exact phrase"],
] as const;

const scamKeywords = `free nitro, free discord nitro, nitro giveaway, *nitro gift*, steam gift*, @everyone free, claim your prize, airdrop*, crypto giveaway, dm me for free*`;

const inviteRegex = `(discord\\.gg|discord(app)?\\.com/invite)/\\S+`;

export const setUpAutoModInDiscord: BlogPost = {
  slug: "how-to-set-up-automod-in-discord",
  title: "How to Set Up AutoMod in Discord (Complete Guide)",
  metaTitle: "How to Set Up Discord AutoMod: Rules, Keywords & Tips (2026)",
  description:
    "Set up Discord AutoMod to block spam, bad words, scam links and mention raids. Every built-in rule explained, keyword wildcards and regex, recommended settings, exemptions and fixes.",
  tagline: "Block spam, scams & bad words",
  icon: "chat",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  readingMinutes: 10,
  hideGeneratorCta: true,
  faqs: [
    {
      question: "What is AutoMod in Discord?",
      answer:
        "AutoMod is Discord's built-in moderation tool. It checks messages and member names against rules you set, and can block the message, alert your moderators and time out the member automatically, without a bot.",
    },
    {
      question: "Why can't I find AutoMod in my server settings?",
      answer:
        "You need the Manage Server permission, and in most servers AutoMod appears once Community is turned on (Server Settings → Enable Community). In newer versions of Discord it can also sit under Safety Setup.",
    },
    {
      question: "Does AutoMod work on admins and moderators?",
      answer:
        "No. Members with the Administrator or Manage Server permission are skipped automatically, and you can exempt other roles and channels yourself. That's why you should test rules with a normal account.",
    },
    {
      question: "Can AutoMod block links?",
      answer:
        "Yes. Add a custom keyword rule with a regex pattern, such as one that matches discord.gg invite links, or block specific domains with keywords. Exempt trusted roles or a links channel so people can still share where you allow it.",
    },
    {
      question: "Can members see their blocked message?",
      answer:
        "The member sees a notice that their message was blocked, and you can add a short custom explanation. If you set up an alert channel, moderators see the full blocked message there.",
    },
    {
      question: "Do I still need a moderation bot?",
      answer:
        "Many servers don't. AutoMod handles spam, bad words, scam phrases and mention raids. Bots are still useful for logging every edit and deletion, warning systems, and advanced raid protection.",
    },
    {
      question: "Can I set up AutoMod on mobile?",
      answer:
        "Some AutoMod settings can be changed in the mobile app, but the full editor is easiest on desktop or in a browser, especially for keyword lists and regex.",
    },
  ],
  body: (
    <>
      <BlogImage
        src="/blog/how-to-set-up-automod-in-discord.webp"
        alt="Discord AutoMod settings with Block Mention Spam, Block Suspected Spam Content and Block Commonly Flagged Words switched on, and a red Message blocked by AutoMod notice"
        href="/discord-text-formatting"
        label="Discord Text Formatting"
        priority
      />

      <p>
        Every growing Discord server meets the same problems sooner or later: scam links promising free Nitro,
        someone pinging fifty people at once, or a word you&apos;d rather not see in your chat. You can&apos;t
        watch every channel all the time. <strong>AutoMod</strong> can.
      </p>
      <p>
        AutoMod is Discord&apos;s built-in moderation tool. It checks every message against rules you set and
        acts in less than a second: blocking the message, alerting your moderators and, if you want, timing
        the member out. This guide explains every AutoMod rule, how to set each one up, the settings that work
        for most servers, and the keyword tricks most guides skip.
      </p>

      <h2 id="quick-answer">Quick Answer</h2>
      <p>
        Open <strong>Server Settings → AutoMod</strong> (or <strong>Safety Setup</strong> in newer versions).
        Click <strong>Set Up</strong> on a rule such as Block Mention Spam or Block Commonly Flagged Words,
        choose what AutoMod should do (block the message, send an alert, time out the member), add any roles
        or channels to skip, and click <strong>Save</strong>.
      </p>

      <h2 id="before">Before You Start</h2>
      <ul>
        <li>
          <strong>Permission:</strong> you need to be the server owner or have <strong>Manage Server</strong>.
        </li>
        <li>
          <strong>Community:</strong> in most servers, AutoMod shows up once Community is turned on in{" "}
          <strong>Server Settings → Enable Community</strong>. Our guide on{" "}
          <Link href="/blog/how-to-make-a-discord-server">how to make a Discord server</Link> explains what
          Community changes.
        </li>
        <li>
          <strong>An alert channel:</strong> create a private <code>#mod-logs</code> channel first, so AutoMod
          has somewhere to report what it blocks. See{" "}
          <Link href="/blog/how-to-make-a-private-channel-in-discord">how to make a private channel</Link>.
        </li>
        <li>
          <strong>Use desktop if you can.</strong> The full editor, especially keyword lists, is easiest on PC
          or in a browser.
        </li>
      </ul>

      <h2 id="rules">What AutoMod Can Do: The Built-In Rules</h2>
      <p>AutoMod gives you a set of ready-made rules plus your own custom ones:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Rule</th>
              <th scope="col">What it catches</th>
              <th scope="col">Good starting setting</th>
            </tr>
          </thead>
          <tbody>
            {ruleRows.map(([rule, catches, setting]) => (
              <tr key={rule}>
                <td>
                  <strong>{rule}</strong>
                </td>
                <td>{catches}</td>
                <td>{setting}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="setup">How to Set Up AutoMod, Step by Step</h2>
      <ol>
        <li>
          Click your server name at the top left and open <strong>Server Settings</strong>.
        </li>
        <li>
          Open <strong>AutoMod</strong> in the left menu (in newer versions, look under{" "}
          <strong>Safety Setup</strong>).
        </li>
        <li>
          Find the rule you want and click <strong>Set Up</strong> (or <strong>Edit</strong>).
        </li>
        <li>Adjust the rule&apos;s options, such as the mention limit or which word lists to use.</li>
        <li>
          Choose the <strong>responses</strong>: block the message, send an alert to a channel, and/or time
          out the member.
        </li>
        <li>
          Add <strong>exemptions</strong>: roles and channels this rule should skip.
        </li>
        <li>
          Click <strong>Save Rule</strong>. It starts working straight away.
        </li>
      </ol>

      <h2 id="responses">AutoMod Responses Explained</h2>
      <ul>
        <li>
          <strong>Block message.</strong> The message never appears in the channel. The member sees a notice,
          and you can add a short <strong>custom explanation</strong>, like &ldquo;Links aren&apos;t allowed
          here, please use #self-promo.&rdquo; A clear reason cuts down on confused members and repeat
          attempts.
        </li>
        <li>
          <strong>Send alert.</strong> AutoMod posts a report in the channel you pick, showing who posted,
          what they wrote and which rule caught it. Moderators can time out or remove the member right from
          the alert.
        </li>
        <li>
          <strong>Timeout member.</strong> The member can&apos;t send messages or join voice for the time you
          pick, from a minute to a week. Save this for clear-cut abuse like mention raids and scams, not
          borderline words.
        </li>
      </ul>
      <p>
        <strong>Tip:</strong> for new rules, start with <strong>alert only</strong> for a few days.
        You&apos;ll see what the rule catches, including mistakes, before it starts blocking real
        conversations.
      </p>

      <h2 id="mention-spam">Block Mention Spam (Stop Raids)</h2>
      <p>
        Raiders and spam bots often ping as many people as possible in one message. This rule blocks any
        message with more <strong>unique mentions</strong> (users and roles) than your limit.
      </p>
      <ul>
        <li>
          <strong>Limit:</strong> 5–10 mentions works for most servers. Real messages rarely ping more than a
          handful of people.
        </li>
        <li>
          <strong>Responses:</strong> block, alert and a timeout. Mass pinging is almost never an accident.
        </li>
        <li>
          <strong>Raid protection:</strong> if it&apos;s offered, turn on the option to detect mention raids,
          which catches many accounts spamming mentions together.
        </li>
      </ul>

      <h2 id="flagged-words">Block Commonly Flagged Words</h2>
      <p>
        Discord maintains these word lists for you, so you don&apos;t have to type out slurs yourself. Pick
        the lists that fit your community:
      </p>
      <ul>
        <li>
          <strong>Insults and slurs</strong>: recommended for almost every server.
        </li>
        <li>
          <strong>Sexual content</strong>: recommended for any server with younger members or that isn&apos;t
          age-restricted.
        </li>
        <li>
          <strong>Severe profanity</strong>: optional. Casual gaming and friend servers often leave this off.
        </li>
      </ul>
      <p>
        Each list has an <strong>allow list</strong>, so you can let through a word that gets caught by
        mistake in your community, such as a game term.
      </p>

      <h2 id="custom-keywords">Custom Keyword Rules (The Most Powerful Part)</h2>
      <p>
        Custom rules let you block or flag any words you choose. Type keywords separated by commas, and use an
        asterisk <code>*</code> as a wildcard:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Keyword</th>
              <th scope="col">Matches</th>
            </tr>
          </thead>
          <tbody>
            {wildcardRows.map(([keyword, matches]) => (
              <tr key={keyword}>
                <td>
                  <code>{keyword}</code>
                </td>
                <td>{matches}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <strong>
          Be careful with <code>*word*</code>:
        </strong>{" "}
        it catches the letters inside innocent words too. A short keyword with wildcards on both sides is the
        most common cause of false alarms.
      </p>

      <h3>Starter rule: block scam messages</h3>
      <p>
        Fake Nitro and gift scams are the most common threat in Discord servers. Paste this list into a custom
        rule, set it to <strong>block + alert + timeout</strong>, and edit it as new scams appear:
      </p>
      <CopyBlock text={scamKeywords} label="Scam keyword list" />

      <h3>Starter rule: block Discord invite links</h3>
      <p>
        Stop members from advertising other servers. In a custom rule, add this to the{" "}
        <strong>regex patterns</strong> box, then exempt a <code>#partners</code> channel or your staff role:
      </p>
      <CopyBlock text={inviteRegex} label="Invite link regex" />
      <p>
        Regex (regular expressions) matches patterns instead of fixed words. This one catches{" "}
        <code>discord.gg/</code> and <code>discord.com/invite/</code> links. If regex looks scary, the keyword{" "}
        <code>discord.gg/*</code> is a simpler (but less complete) option.
      </p>

      <h3>Allow lists</h3>
      <p>
        Every custom rule has an allow list for words that should <em>never</em> be caught. If your rule
        blocks <code>*ass*</code>, for example, add words like <code>class</code>, <code>pass</code> and{" "}
        <code>assist</code> to the allow list. Or better, use a more precise keyword in the first place.
      </p>

      <h2 id="profile-names">Block Words in Member Names</h2>
      <p>
        Bad words don&apos;t only show up in messages. This rule checks{" "}
        <strong>usernames, display names and server nicknames</strong> against your keywords. When it matches,
        AutoMod can hide the name and stop the member from chatting until a moderator reviews it or they
        change their name.
      </p>
      <p>
        Fancy names made with Unicode fonts are normal on Discord (that&apos;s what our{" "}
        <Link href="/">Discord font generator</Link> makes), so focus this rule on genuinely offensive words,
        not on styled letters or symbols.
      </p>

      <h2 id="exemptions">Exemptions: Who AutoMod Skips</h2>
      <ul>
        <li>
          <strong>Always skipped:</strong> the server owner and members with Administrator or Manage Server.
        </li>
        <li>
          <strong>Exempt roles:</strong> add trusted roles, such as Moderator or a bot&apos;s role, to each
          rule.
        </li>
        <li>
          <strong>Exempt channels:</strong> skip channels where a rule doesn&apos;t make sense, like a{" "}
          <code>#self-promo</code> channel for the invite link rule or an 18+ channel for profanity.
        </li>
      </ul>
      <p>
        Set up the roles you need first with our guide on{" "}
        <Link href="/blog/how-to-make-roles-in-discord">how to make roles in Discord</Link>.
      </p>

      <h2 id="recommended">Recommended AutoMod Setup for Most Servers</h2>
      <ol>
        <li>
          <strong>Mention spam:</strong> limit 5–10, block + alert + 1-hour timeout.
        </li>
        <li>
          <strong>Suspected spam:</strong> on, block + alert.
        </li>
        <li>
          <strong>Flagged words:</strong> insults and slurs on (plus sexual content for general servers),
          block + alert.
        </li>
        <li>
          <strong>Scam keywords:</strong> the starter list above, block + alert + timeout.
        </li>
        <li>
          <strong>Invite links:</strong> the regex above, block + alert, with a partners channel exempt.
        </li>
        <li>
          <strong>Member names:</strong> your worst keywords, alert so mods can review.
        </li>
      </ol>
      <p>
        AutoMod works best alongside clear rules. Post them with our{" "}
        <Link href="/blog/discord-server-rules-template">Discord server rules template</Link>, so members know
        why a message was blocked.
      </p>

      <h2 id="test">How to Test Your AutoMod Rules</h2>
      <ol>
        <li>Use a second account, or ask a friend with no special roles, since admins are skipped.</li>
        <li>Post a harmless test, like a keyword from your custom rule, in a normal channel.</li>
        <li>Check that the message is blocked and an alert appears in your mod-logs channel.</li>
        <li>Delete the test alert, and remove any timeout it triggered.</li>
      </ol>

      <h2 id="limits">What AutoMod Can&apos;t Do</h2>
      <ul>
        <li>
          <strong>It doesn&apos;t understand context.</strong> It matches words and patterns, so sarcasm,
          jokes and quotes can still trigger it, and clever spellings can slip past.
        </li>
        <li>
          <strong>It doesn&apos;t check images.</strong> For images, use Discord&apos;s{" "}
          <strong>explicit media content filter</strong> in Safety Setup.
        </li>
        <li>
          <strong>It has limits.</strong> There&apos;s a cap on how many custom rules, keywords and regex
          patterns each server can have, so keep lists focused.
        </li>
        <li>
          <strong>It doesn&apos;t replace people.</strong> Treat AutoMod as your first line of defense, and
          keep active moderators for everything else.
        </li>
      </ul>

      <h2 id="fixes">AutoMod Problems and Fixes</h2>
      <ul>
        <li>
          <strong>No AutoMod option:</strong> turn on Community, and check you have Manage Server.
        </li>
        <li>
          <strong>My test message wasn&apos;t blocked:</strong> you&apos;re an admin or have an exempt role.
          Test with a normal account.
        </li>
        <li>
          <strong>Normal messages are being blocked:</strong> a wildcard keyword is too broad. Remove the{" "}
          <code>*</code> on one side, or add the innocent words to the allow list.
        </li>
        <li>
          <strong>No alerts are showing:</strong> check the rule has &ldquo;Send alert&rdquo; turned on, and
          that AutoMod (and your mods) can view the alert channel.
        </li>
        <li>
          <strong>A bot&apos;s messages get blocked:</strong> add the bot&apos;s role to the rule&apos;s
          exempt roles.
        </li>
      </ul>
    </>
  ),
  outro: (
    <>
      <h2>Keep Building Your Server</h2>
      <ul>
        <li>
          <Link href="/blog/discord-server-rules-template">Discord server rules template</Link>: rules to post
          alongside AutoMod
        </li>
        <li>
          <Link href="/blog/how-to-make-a-private-channel-in-discord">How to make a private channel</Link>: a
          mod-logs channel for alerts
        </li>
        <li>
          <Link href="/blog/how-to-make-roles-in-discord">How to make roles in Discord</Link>: staff roles and
          exemptions
        </li>
        <li>
          <Link href="/blog/how-to-make-a-discord-server">How to make a Discord server</Link>: the full setup
          guide
        </li>
        <li>
          <Link href="/blog/discord-announcement-templates">Discord announcement templates</Link>: tell
          members about new rules
        </li>
      </ul>
    </>
  ),
};
