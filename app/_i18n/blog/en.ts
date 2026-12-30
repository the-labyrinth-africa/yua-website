import type { BlogSlug } from "../../_lib/blog";
import type { ArticleText } from "./types";

/* Articles anglais du blog, mêmes sections que `fr.ts` ; vocabulaire de l'application traduite. */
export const articlesEn: Record<BlogSlug, ArticleText> = {
  "yua-app-presentation": {
    title: "Yua app: the app that makes the group's money visible to all",
    metaTitle: "Yua app: the app for tontines and associations",
    description:
      "What is Yua app? Meet the mobile app that helps you run a tontine, a mutual or an association, and lets every member follow each contribution live.",
    category: "Discover Yua",
    tags: ["Yua app", "Mobile app", "Tontine", "Association"],
    keywords: ["Yua", "Yua app", "Yua application", "tontine app", "association app", "group savings app", "Ivory Coast"],
    imageAlt: "The Yua app on a phone, with two group members following their contributions on either side",
    hook: "“How much is left in the kitty?” If that question makes your group uncomfortable, it is time for a new method. With Yua, the answer is in every member's pocket, at any hour.",
    takeaways: [
      "Yua is a mobile app, on iPhone and Android, for managing a group's money.",
      "It suits tontines, mutuals and associations.",
      "Every member sees the balance, contributions and withdrawals live.",
      "Creating your account and your group is free, with no subscription.",
    ],
    sections: [
      {
        id: "yua-app-c-est-quoi",
        title: "What is Yua app?",
        blocks: [
          "**Yua** is a mobile app designed in Côte d'Ivoire for groups that pool money: tontines, mutuals and associations. Its idea fits in one sentence: the group's money should be visible to the whole group.",
          "In practice, the Yua app looks like a messaging app. You open your group and, instead of messages, you see contributions and withdrawals: who, how much, when and why. The balance sits at the top, the same for everyone.",
          "Searching for “Yua app” in your store? The surest way is the [official download page](/telecharger), which leads straight to the App Store and Google Play.",
        ],
      },
      {
        id: "pour-qui",
        title: "Who is the Yua app for?",
        blocks: [
          {
            list: [
              "**Tontines**: between colleagues, friends, traders or family. The order of rounds is known and the pot goes to the right person.",
              "**Mutuals**: regular or one-off contributions and support paid to members, all followed in one place.",
              "**Associations**: the board manages, and members follow the accounts without waiting for the next meeting.",
            ],
          },
          "One account is enough for several groups: the office tontine, the village mutual and the alumni association, side by side.",
        ],
      },
      {
        id: "fonctionnalites",
        title: "What you can do with Yua",
        blocks: [
          {
            list: [
              "**Contribute with Mobile Money**, with Wave today. Orange Money, MTN MoMo and Moov Money are coming soon.",
              "**Follow the group's balance** and find any operation in the history.",
              "**Organise a tontine's rounds**: an order you choose, one suggested by Yua, or a random draw.",
              "**Give everyone a role** in an association: president, secretary, treasurer, auditor, member.",
              "**Get notified** of every contribution, every withdrawal and when your turn comes.",
              "**View your groups without a network**, with their latest operations.",
            ],
          },
          "To see the app in action, the [video tutorials](/tutoriels) show each step in a few minutes.",
        ],
      },
      {
        id: "bien-demarrer",
        title: "Getting started with Yua in three steps",
        blocks: [
          {
            steps: [
              "**Create your account.** Enter your phone number and the code received by SMS, then choose a PIN code. No password to remember.",
              "**Create or join a group.** Choose a tontine or an organisation, name it, then invite members from your contacts, by number or with a link.",
              "**Contribute and follow.** Pay with Mobile Money: once the payment is confirmed, the contribution appears in the group and the balance moves live.",
            ],
          },
        ],
      },
      {
        id: "prix",
        title: "How much does Yua cost?",
        blocks: [
          "Creating your account and your group is free, and there is no subscription. A small contribution is only added when you pay in: 1% for the payment service's fees and 0.5% for the operation's fees. It is shown before you pay, and the group always receives the full amount.",
          "Example: for a contribution of 10,000 FCFA, you pay 10,150 FCFA and the group receives exactly 10,000 FCFA. Withdrawals cost nothing extra. Work out your own amount in the [pricing section](/#tarifs).",
          { tip: "Yua is not a bank: the app lends no money and pays no interest. It helps your group contribute, follow and withdraw with full clarity." },
        ],
      },
    ],
    faq: [
      { question: "Is the Yua app free?", answer: "Yes, downloading Yua, creating an account and creating a group are free. Only a small contribution, shown before you pay, is added to each contribution." },
      { question: "Which phones does Yua app work on?", answer: "Yua is available on iPhone, in the App Store, and on Android, in Google Play." },
      { question: "Does every member need Yua?", answer: "Yes, each member joins the group with their own account. That is what lets everyone see the balance and the history from their phone." },
    ],
    cta: { title: "Your group deserves clear accounts.", text: "Install Yua, create your group for free and show it to your members tonight. One contribution is all it takes to get it." },
  },

  "comment-fonctionne-une-tontine": {
    title: "How does a tontine work? Definition, example and calculation",
    metaTitle: "How does a tontine work? Definition and example",
    description:
      "Tontine explained: a simple definition, how the rounds work, a worked example in FCFA and tips for starting a tontine with friends, colleagues or family.",
    category: "Tontine",
    tags: ["Tontine", "Definition", "Worked example", "Savings"],
    keywords: ["tontine", "what is a tontine", "how does a tontine work", "rotating savings group", "ROSCA", "African tontine", "susu", "Yua app"],
    imageAlt: "Four participants gathered around a circle representing the rounds of a tontine",
    hook: "Alone, setting 100,000 FCFA aside takes months and plenty of willpower. With five of you, it can be in your hands from the very first round. That is the magic of a tontine, provided you start it well.",
    takeaways: [
      "A tontine brings together people who contribute the same amount at regular intervals.",
      "In each round, one person receives the whole pot.",
      "There are as many rounds as participants: by the end, everyone has received once.",
      "Success rests on three things: a realistic amount, a clear order and tracking everyone can see.",
    ],
    sections: [
      {
        id: "definition",
        title: "Tontine: a simple definition",
        blocks: [
          "A **tontine** is a group of people who trust each other and each pay in the same sum at regular intervals. In each round, all the contributions, the **pot**, go to a single participant. Then it starts again, until everyone has received.",
          "This kind of group saving, also called a rotating savings group, is practised across Africa under different names: susu in Ghana, njangi in Cameroon, chama in Kenya, stokvel in South Africa. In Côte d'Ivoire, you find it at the market, at the office, in the neighbourhood and in families.",
        ],
      },
      {
        id: "exemple",
        title: "Tontine example: the calculation step by step",
        blocks: [
          "Take five colleagues who contribute 20,000 FCFA a month. In each round, the pot is 5 × 20,000 = **100,000 FCFA**.",
          {
            table: {
              head: ["Round", "Everyone pays", "Pot", "Beneficiary"],
              rows: [
                ["Month 1", "20,000 FCFA", "100,000 FCFA", "Awa"],
                ["Month 2", "20,000 FCFA", "100,000 FCFA", "Kofi"],
                ["Month 3", "20,000 FCFA", "100,000 FCFA", "Adjoua"],
                ["Month 4", "20,000 FCFA", "100,000 FCFA", "Moussa"],
                ["Month 5", "20,000 FCFA", "100,000 FCFA", "Fatou"],
              ],
            },
          },
          "After five months, everyone has paid 100,000 FCFA and received 100,000 FCFA. Nobody made money at the others' expense: what you gain is a large sum available all at once, and the motivation to save without giving in.",
          "The formula to remember: **pot = contribution × number of participants**, and **duration = number of participants × period**.",
        ],
      },
      {
        id: "premier-ou-dernier",
        title: "Is it better to be first or last?",
        blocks: [
          "Receiving first means having the sum right away and completing it afterwards, round after round. Receiving last means saving steadily and collecting a nice amount at the end.",
          "So it all depends on your project. Back to school in September, or stock to buy before the holidays? Tell the group before you start. Our guide to [the order of beneficiaries in a tontine](/blog/ordre-beneficiaires-tontine) covers the ways to set it.",
        ],
      },
      {
        id: "demarrer",
        title: "How to start a tontine in 5 steps",
        blocks: [
          {
            steps: [
              "**Bring together people you trust.** A small solid group beats a large uncertain one.",
              "**Set an amount everyone can keep up**, even in difficult months.",
              "**Choose the rhythm**: weekly or monthly, depending on your income.",
              "**Decide on the order of rounds** and make it known to all.",
              "**Keep a visible record**: who has contributed, who has received, who is next.",
            ],
          },
          "To avoid misunderstandings, write down a few shared rules too. We suggest a list in [the rules of a tontine without arguments](/blog/regles-tontine-sans-dispute).",
        ],
      },
      {
        id: "avec-yua",
        title: "Follow your tontine with the Yua app",
        blocks: [
          "With **Yua app**, the creator chooses the amount, the rhythm and the order of rounds, then invites the participants. Everyone contributes with Mobile Money and sees live who has already paid in for the current round.",
          "When everyone has contributed and the round's date has arrived, the beneficiary is told it is their turn. Only they can then withdraw the pot. At the end, every participant finds the full summary of the tontine.",
        ],
      },
    ],
    faq: [
      { question: "How many people do you need for a tontine?", answer: "Two are enough, but most tontines bring together a small group of people who know each other. The more participants, the bigger the pot and the longer the tontine lasts." },
      { question: "Does a tontine make money?", answer: "No. In a classic tontine, everyone receives the equivalent of what they paid in. The benefit is saving together and having a large sum in one go. Be wary of any “tontine” that promises a profit." },
      { question: "Can you join a tontine that has already started?", answer: "With Yua, yes, as long as nobody has withdrawn their pot yet. The newcomer catches up on contributions from the first round and takes a place at the end of the order." },
    ],
    cta: { title: "What if your next project started with a tontine?", text: "Choose the amount, invite the people you trust, and let Yua show everyone where the round stands." },
  },

  "application-tontine-en-ligne": {
    title: "Online tontine: notebook, WhatsApp or app, which should you choose?",
    metaTitle: "Online tontine app: how to choose the right one",
    description:
      "Notebook, WhatsApp group, spreadsheet or tontine app: compare the options and take your tontine online without losing the group's trust.",
    category: "Tontine",
    tags: ["Online tontine", "App", "Comparison", "WhatsApp"],
    keywords: ["tontine app", "online tontine", "digital tontine", "mobile tontine", "manage a tontine", "savings group app", "Yua", "Yua app"],
    imageAlt: "A crossed-out tontine notebook replaced by a tontine app on a phone",
    hook: "A torn page, a screenshot nobody can find, an “I already paid” nobody can check: that is all it takes to damage ten years of friendship. Your tontine deserves better than a notebook.",
    takeaways: [
      "The notebook is simple, but one person keeps it and few people see it.",
      "WhatsApp spreads the word, without adding up or sorting the contributions.",
      "A tontine app links payment and tracking: nothing left to copy out.",
      "The right test: every participant sees the same thing, at the same time.",
    ],
    sections: [
      {
        id: "cahier",
        title: "The tontine notebook: simple but fragile",
        blocks: [
          "The notebook has proved itself: one page per round, one line per participant, a tick when it is paid. But it rests on one person. If it gets wet, goes missing or stays at home on meeting day, the whole group waits.",
          "Above all, the others cannot see it. And when you cannot see, you ask: “did you write down my payment?”.",
        ],
      },
      {
        id: "whatsapp",
        title: "Running a tontine on WhatsApp: handy, soon overwhelmed",
        blocks: [
          "The WhatsApp group solved part of the problem: everyone shares their screenshot and everyone knows. By the third round, the screenshots are lost between birthday wishes and voice notes. Someone has to go back over it all, add it up and chase people.",
          "A spreadsheet is better at sums, but every payment still has to be copied in by hand, and few people open it on their phone.",
        ],
      },
      {
        id: "comparatif",
        title: "Comparison: notebook, WhatsApp, spreadsheet, app",
        blocks: [
          {
            table: {
              head: ["", "Notebook", "WhatsApp", "Spreadsheet", "Yua app"],
              rows: [
                ["Visible to all", "No", "Yes", "If shared", "Yes, live"],
                ["Up-to-date balance", "By hand", "No", "By hand", "Automatic"],
                ["Built-in payment", "No", "No", "No", "Yes, Mobile Money"],
                ["Order of rounds", "Written down", "Hard to find", "Written down", "Shown to all"],
                ["Easy-to-search history", "Difficult", "Difficult", "Yes", "Yes"],
              ],
            },
          },
        ],
      },
      {
        id: "criteres",
        title: "5 criteria for choosing a tontine app",
        blocks: [
          {
            list: [
              "**Transparency.** Does every participant see all contributions, or only their own?",
              "**The pot.** Does the app make sure only the round's beneficiary can withdraw it?",
              "**Payment.** Can you contribute with the Mobile Money service the group already uses?",
              "**Price.** Are the fees shown before you pay?",
              "**Simplicity.** Will the least tech-savvy person in the group manage on their own?",
            ],
          },
          "**Yua** was designed around these five questions. The group's journal reads like a conversation, you sign in with a number and a PIN code, and fees appear before you confirm. The [Trust](/securite) page explains how the pot is protected.",
        ],
      },
      {
        id: "passer-en-ligne",
        title: "Taking your tontine online without rushing anyone",
        blocks: [
          {
            steps: [
              "**Wait for the end of a cycle.** Starting a new tontine in the app is easier than moving one halfway through.",
              "**Show the app at a meeting**, on a single phone: one group, one contribution, the balance moving.",
              "**Help the less confident sign up**: a number, a code received by SMS, a PIN code.",
              "**Keep the notebook for one more round**, in parallel, if it reassures people. It will soon be forgotten.",
            ],
          },
        ],
      },
    ],
    faq: [
      { question: "Which app should I use for a tontine?", answer: "Choose an app where every participant sees all contributions, where the order of rounds is known and where only the beneficiary withdraws the pot. That is how Yua works, on iPhone and Android." },
      { question: "Is an online tontine reliable?", answer: "It is as reliable as the group behind it. The app brings clarity, with confirmed payments, a history and a visible order; choosing participants you trust remains essential." },
      { question: "Can you run an online tontine with people who live far away?", answer: "Yes. Participants do not need to meet: everyone contributes and follows the tontine from their phone, with a payment service available in the app." },
    ],
    cta: { title: "Put the notebook away. Keep the trust.", text: "Start your next tontine on Yua: every contribution shows up by itself, and everyone sees the same thing." },
  },

  "cotisations-association": {
    title: "Managing association contributions without chasing members",
    metaTitle: "Managing association contributions: the guide",
    description:
      "How to set, collect and track an association's contributions: amount, rhythm, reminders, transparency. The simple method, with the Yua app.",
    category: "Association",
    tags: ["Association", "Contributions", "Treasury", "Reminders"],
    keywords: ["association contributions", "membership fees", "track contributions", "association software", "association app", "association treasury", "Yua app"],
    imageAlt: "The list of an association's member contributions, almost all paid",
    hook: "You did not join the board to spend your Sundays asking for 2,000 FCFA. What if members paid of their own accord, simply because it is easy and everything can be seen?",
    takeaways: [
      "A contribution gets paid more readily when its amount, rhythm and purpose are clear.",
      "Separate regular contributions from one-off ones.",
      "Tracking everyone can see replaces most reminders.",
      "Let people pay remotely, and several months at once.",
    ],
    sections: [
      {
        id: "pourquoi-retards",
        title: "Why contributions come in late",
        blocks: [
          "Rarely out of bad will. The member forgot, missed the meeting, no longer knows how much they owe, or wonders what the money is for. Four causes, and four very practical solutions.",
          "The good news: none of them requires raising your voice. Good **contribution management** is mostly about making payment easy and tracking visible.",
        ],
      },
      {
        id: "fixer",
        title: "Setting a clear contribution for your association",
        blocks: [
          "Start from your needs: running costs, this year's projects, a small margin for surprises. Divide by the number of members who really pay, not by the number registered.",
          {
            list: [
              "**Regular contribution**: monthly, quarterly or yearly, it keeps the association alive.",
              "**One-off contribution**: for an event, a bereavement, a piece of equipment.",
              "**Free contribution**: everyone gives what they like, with a reason.",
            ],
          },
          "Example: 40 members at 2,000 FCFA a month makes 80,000 FCFA a month and 960,000 FCFA over the year, if everyone is up to date.",
        ],
      },
      {
        id: "collecter",
        title: "Collecting contributions without waiting for the meeting",
        blocks: [
          "Taking cash on meeting day penalises those who are absent and burdens the treasurer. Paying with **Mobile Money** changes everything: people contribute when their salary comes in, wherever they are.",
          "In Yua, the board sets up the association's contributions once, with their amount and rhythm. The member picks theirs, pays, and it is recorded in the group under their name. They can also pay for another member or, if the board allows it, settle several periods at once.",
          { tip: "Offer to settle a quarter in one go: fewer operations for members, and steadier funds for the association." },
        ],
      },
      {
        id: "suivre",
        title: "Tracking contributions: transparency is worth ten reminders",
        blocks: [
          "When everyone sees contributions arriving, the reminder takes care of itself. Nobody needs to name latecomers in public, and those who are up to date feel respected.",
          "That is the principle of the **Yua app**: every contribution appears in the group with the member's name, the amount and the date, and the balance updates live. The treasurer finds a member's history in an instant instead of searching three notebooks.",
        ],
      },
      {
        id: "relancer",
        title: "Reminding a late member, tactfully",
        blocks: [
          {
            list: [
              "**In private first**, never in front of the whole group.",
              "**With facts**: the period and the amount concerned, nothing more.",
              "**With a solution**: pay in two parts, or catch up the following month.",
              "**With meaning**: recall what contributions have already made possible.",
            ],
          },
          "And if the doubt is about the management itself, the answer lies in [the treasurer's role](/blog/role-tresorier-association) and in accounts open to all.",
        ],
      },
    ],
    faq: [
      { question: "How can I track an association's contributions for free?", answer: "A notebook or a spreadsheet is enough for a small group. With Yua, creating the association and inviting its members is free, with no subscription: a small contribution is only added when someone pays in." },
      { question: "What contribution amount should we choose?", answer: "An amount the member with the least means can keep up all year. A small contribution paid by all is better than a large one paid by half the group." },
      { question: "Can I contribute on behalf of another member?", answer: "Yes, in Yua: when you pay, choose the member concerned. The contribution counts for them, and the journal shows who paid for whom." },
    ],
    cta: { title: "No more Sunday reminders.", text: "Create your association on Yua, set up your contributions and let members pay from their phone." },
  },

  "ordre-beneficiaires-tontine": {
    title: "Order of beneficiaries in a tontine: choice, agreement or random draw?",
    metaTitle: "Tontine order: random draw or agreed choice?",
    description:
      "Who receives the pot first? Three ways to set the order of beneficiaries in a tontine, with their strengths and our advice for keeping it fair.",
    category: "Tontine",
    tags: ["Tontine", "Random draw", "Pot", "Order of rounds"],
    keywords: ["tontine order", "tontine random draw", "tontine beneficiary", "tontine round", "tontine pot", "Yua", "Yua app"],
    imageAlt: "Four tontine participants numbered in the order of rounds, with a die for the random draw",
    hook: "Everyone pays in the same amount, but everyone wants to go first. Handled badly, that question can break a tontine before the first round. Handled well, it brings the group together.",
    takeaways: [
      "The order of rounds should be decided before the first round's money is gathered.",
      "Three methods: agreement between participants, a suggested order and a random draw.",
      "The best method is the one everyone has accepted and can check.",
    ],
    sections: [
      {
        id: "enjeu",
        title: "Why the order of beneficiaries matters so much",
        blocks: [
          "In a tontine, everyone pays the same sum and receives the same pot. The only difference between participants is **when** they receive it. That is why the order of rounds causes so much discussion.",
          "The first has the money straight away. The last trusts the group to the end. An order announced clearly from the start avoids most of the tension.",
        ],
      },
      {
        id: "accord",
        title: "Method 1: set the order by common agreement",
        blocks: [
          "Everyone says when they need the sum: back to school, rent, a wedding, buying goods. The creator builds the order accordingly.",
          "**Ideal for** a tontine with family or close friends, where people speak frankly. **Watch out**: if two people want the same round, settle it in front of everyone.",
        ],
      },
      {
        id: "propose",
        title: "Method 2: start from a suggested order",
        blocks: [
          "Nobody wants to decide? Let a neutral party suggest. In the Yua app, the creator can ask for an automatically generated order, then approve it. If they ask for another one, the group sees how many times they did.",
          "**Ideal for** a tontine between colleagues, when you want to move fast with no hint of favouritism.",
        ],
      },
      {
        id: "tirage",
        title: "Method 3: the tontine random draw",
        blocks: [
          "Slips of paper in a bag remain a classic. The draw can be done once, at the start, or **in every round**, to keep the surprise.",
          "With Yua, the draw in each round picks the beneficiary once the round's money has been gathered. So nobody can know the result in advance, neither the creator nor the participants.",
          "**Watch out**: with a draw in every round, you cannot predict your date. Avoid it if you are counting on the pot for a specific expense.",
        ],
      },
      {
        id: "comparer",
        title: "Which method should you choose for your tontine?",
        blocks: [
          {
            table: {
              head: ["Method", "Strength", "Limit", "Who for?"],
              rows: [
                ["Common agreement", "Fits people's projects", "Requires discussion", "Family, friends"],
                ["Suggested order", "Quick and neutral", "Less personal", "Colleagues"],
                ["Random draw", "Pure chance", "Unpredictable date", "Groups that enjoy surprises"],
              ],
            },
          },
          "Whatever the method, in **Yua** all participants see the order and how it was set. It no longer moves once the first round's money has been gathered.",
        ],
      },
    ],
    faq: [
      { question: "Can the order of a tontine be changed along the way?", answer: "It is best avoided, because everyone has planned around their date. In Yua, the order can be changed until the first round's money has been gathered; after that, it is fixed." },
      { question: "Should the tontine's creator receive first?", answer: "Nothing requires it. It is a habit in some groups, but many creators choose a middle or late round to inspire trust." },
      { question: "Does the round's beneficiary contribute too?", answer: "In Yua, yes: everyone contributes in every round, beneficiary included. That way the pot is always the same." },
    ],
    cta: { title: "A clear order, zero suspicion.", text: "Choose the order, let Yua suggest it or draw at random: either way, the whole group sees it." },
  },

  "creer-mutuelle-entraide": {
    title: "Starting a mutual aid group: contributions, support and organisation",
    metaTitle: "Starting a mutual aid group: a practical guide",
    description:
      "A mutual between colleagues, family or villagers: how to set contributions, decide on support, share out roles and keep accounts clear for all.",
    category: "Mutual",
    tags: ["Mutual", "Solidarity", "Mutual aid", "Contributions"],
    keywords: ["mutual aid group", "start a mutual", "solidarity fund", "welfare group", "community fund", "mutual contributions", "Yua app"],
    imageAlt: "Four members of a mutual aid group gathered around a heart, a symbol of solidarity",
    hook: "A call in the middle of the night, a hospital stay, a bereavement: on days like these, nobody has the strength to go round asking for help. A well-run mutual is a group that shows up before you even ask.",
    takeaways: [
      "A mutual aid group pools small contributions to support a member at the right moment.",
      "Decide which situations are supported, and how much, before the first hard knock.",
      "A board, even a small one, keeps everything from resting on one person.",
      "A balance everyone can see keeps trust alive between two payments.",
    ],
    sections: [
      {
        id: "definition",
        title: "What is a mutual aid group?",
        blocks: [
          "A **mutual aid group**, or solidarity fund, is a group whose members contribute regularly to help each other at important moments: illness, birth, marriage, bereavement. Colleagues at the same school, people from the same village, an extended family: the principle is the same.",
          "It differs from a [tontine](/blog/comment-fonctionne-une-tontine), where everyone receives the pot in turn. In a mutual, the money stays in the common fund and goes to whoever needs it.",
          { tip: "We are talking here about solidarity between people who know each other. A mutual that offers actual health insurance follows its own rules: check with the authorities in your country." },
        ],
      },
      {
        id: "cotisation",
        title: "Setting the mutual's contribution",
        blocks: [
          "Start small. A mutual of 30 members paying 5,000 FCFA a month gathers 150,000 FCFA every month, or 1,800,000 FCFA in a year. That is already enough to support several families.",
          "Plan for **one-off contributions** too, requested for a specific event, without touching the usual fund.",
        ],
      },
      {
        id: "aides",
        title: "Deciding on support before you need it",
        blocks: [
          "The right time to set the rules is when all is well. Agree on:",
          {
            list: [
              "the situations that qualify for support;",
              "the amount planned for each one;",
              "how long a member must have been present before their first support;",
              "the sum to always keep in the fund for emergencies.",
            ],
          },
          "Write these rules on one page, read them out at a meeting and give a copy to every new member.",
        ],
      },
      {
        id: "bureau",
        title: "Sharing out roles: president, treasurer, secretary",
        blocks: [
          "The president represents the mutual and settles matters, the treasurer follows the money, the secretary keeps the memory of decisions. An auditor casts an outside eye over the fund. To go further, read our article on [the treasurer's role](/blog/role-tresorier-association).",
        ],
      },
      {
        id: "avec-yua",
        title: "Running your mutual with Yua",
        blocks: [
          "In the **Yua app**, create an organisation, invite the members and assign the roles. Contributions arrive by Mobile Money and appear under each person's name.",
          "When the mutual pays out support, the president or the treasurer makes the withdrawal and states the reason. All members see it in the group's journal. And if the board has set a limit for the treasurer, a larger withdrawal waits for the president's approval.",
          "The result: meetings are for talking about members, not for redoing the accounts.",
        ],
      },
    ],
    faq: [
      { question: "What is the difference between a mutual and a tontine?", answer: "In a tontine, each participant receives the pot in turn. In a mutual aid group, contributions stay in a common fund that helps members according to their needs." },
      { question: "How many members do you need to start a mutual aid group?", answer: "A small group is enough to begin. The more members there are, the stronger the fund, provided everyone contributes regularly." },
      { question: "How can we prove the mutual's money is well used?", answer: "By showing every movement: date, amount, reason and author. In Yua, this information is visible to all members as soon as the operation is made." },
    ],
    cta: { title: "Be ready before you need it.", text: "Open your mutual on Yua today: every small contribution counts, and every member sees it arrive." },
  },

  "cotiser-mobile-money-wave": {
    title: "Paying your contribution with Mobile Money: Wave today, others soon",
    metaTitle: "Pay your contribution with Mobile Money and Wave",
    description:
      "How to pay a tontine or association contribution with Mobile Money: the steps with Wave, fees, proof of payment and good habits, with the Yua app.",
    category: "Mobile Money",
    tags: ["Mobile Money", "Wave", "Payment", "Contributions"],
    keywords: ["Mobile Money", "Wave contribution", "Mobile Money contribution", "Wave tontine", "Orange Money", "MTN MoMo", "Moov Money", "Yua app"],
    imageAlt: "A contribution sent by Mobile Money from a phone to the group's pot",
    hook: "You already pay for your taxi and your shopping with your phone. Why cross town with banknotes to pay your contribution? A few taps are enough, and the whole group knows.",
    takeaways: [
      "Mobile Money lets you contribute remotely, with no cash and no travel.",
      "Sending money to the treasurer's personal number means copying everything out by hand.",
      "In Yua, a payment with Wave is recorded in the group by itself.",
      "The total is shown before you confirm.",
    ],
    sections: [
      {
        id: "pourquoi",
        title: "Why pay contributions with Mobile Money?",
        blocks: [
          "In Côte d'Ivoire as elsewhere in West Africa, **Mobile Money** is part of daily life: people pay for taxis, shopping and bills with it. Adding the tontine or association contribution comes naturally.",
          {
            list: [
              "No need to be at the meeting.",
              "No cash to carry or count.",
              "A trace of every payment, with its date and amount.",
            ],
          },
        ],
      },
      {
        id: "numero-personnel",
        title: "The limits of the treasurer's personal number",
        blocks: [
          "Many groups send contributions to the treasurer's number. It is simple, but the group's money mixes with their own. They then have to sort, write down and answer everyone.",
          "The day the treasurer changes, it all has to be redone. It is better for payments to arrive directly in the group's space, in full view.",
        ],
      },
      {
        id: "etapes",
        title: "Paying your contribution with Wave in Yua, step by step",
        blocks: [
          {
            steps: [
              "**Open your group** in the Yua app and choose the contribution to pay.",
              "**Check who you are paying for**: yourself or another member.",
              "**Choose Wave** and look at the summary: amount received by the group, fees, total.",
              "**Confirm the payment** in Wave.",
              "**Find your contribution** in the group's journal, with the status “Confirmed”.",
            ],
          },
          "The status sometimes stays “In progress” for a few moments. Nothing to do: it updates by itself, so there is no need to pay a second time.",
        ],
      },
      {
        id: "frais",
        title: "How much does a Mobile Money contribution cost?",
        blocks: [
          "In Yua, a small contribution is added to what you pay in: 1% for the payment service's fees and 0.5% for the operation's fees. The group always receives the full amount.",
          {
            table: {
              head: ["Contribution", "Received by the group", "Total paid"],
              rows: [
                ["5,000 FCFA", "5,000 FCFA", "5,075 FCFA"],
                ["10,000 FCFA", "10,000 FCFA", "10,150 FCFA"],
                ["50,000 FCFA", "50,000 FCFA", "50,750 FCFA"],
              ],
            },
          },
          "For another amount, use [the simulator](/#tarifs). The day's fees are always shown in the app before you confirm.",
        ],
      },
      {
        id: "autres-services",
        title: "Orange Money, MTN MoMo, Moov Money: when?",
        blocks: [
          "Today, payments in **Yua app** are made with Wave. Orange Money, MTN MoMo and Moov Money have been announced and will appear in the app as soon as they open: nothing to reinstall, no group to recreate.",
          { tip: "A good habit, whatever the service: never give out your secret code, or a code received by SMS, even to someone who says they are calling from support." },
        ],
      },
    ],
    faq: [
      { question: "Can you pay a tontine with Wave?", answer: "Yes. In Yua, each participant pays their contribution with Wave, and once confirmed it appears in the tontine, visible to all." },
      { question: "What is the minimum contribution in Yua?", answer: "A payment ranges from 100 to 2,000,000 FCFA. In a tontine, the amount is the same for everyone and set from the start by the creator." },
      { question: "How do I prove I paid my contribution?", answer: "The confirmed contribution stays in the group's journal, with your name, the date, the amount and a reference. No more sending screenshots." },
    ],
    cta: { title: "Your next contribution, in a few taps.", text: "Download Yua, choose your contribution, pay with Wave: it is recorded under your name, in front of the whole group." },
  },

  "regles-tontine-sans-dispute": {
    title: "10 rules for a tontine without arguments",
    metaTitle: "Tontine rules: 10 tips to avoid arguments",
    description:
      "Late payments, order of rounds, a participant leaving: the 10 rules to set before starting a tontine, with a template to adapt to your group.",
    category: "Tontine",
    tags: ["Tontine", "Rules", "Tips", "Trust"],
    keywords: ["tontine rules", "tontine agreement", "tontine template", "tontine problems", "tontine with friends", "savings group rules", "Yua"],
    imageAlt: "Two smiling participants on either side of the list of their tontine's rules",
    hook: "A tontine almost never breaks over money. It breaks over a silence: a rule everyone thought was obvious and nobody had said. Ten sentences are enough to avoid it.",
    takeaways: [
      "Most arguments come from a rule nobody had said out loud.",
      "One page of rules is enough, as long as everyone has accepted it.",
      "Tracking everyone can see is the rule that protects all the others.",
    ],
    sections: [
      {
        id: "avant",
        title: "Before you start: the basic rules",
        blocks: [
          {
            steps: [
              "**Only invite people someone in the group knows well.** Trust cannot be made up for along the way.",
              "**Choose an amount that is comfortable for all.** If one participant hesitates, lower it.",
              "**Set a precise date**, “the 5th of every month” rather than “early in the month”.",
              "**Decide on the order of rounds** and announce it to everyone before the first payment.",
            ],
          },
          "For that last point, compare [the three ways to set the order](/blog/ordre-beneficiaires-tontine).",
        ],
      },
      {
        id: "pendant",
        title: "During the tontine: keeping the rhythm",
        blocks: [
          {
            list: [
              "**Rule 5: the pot goes out when it is complete.** Handing over a half-full pot creates two problems instead of one.",
              "**Rule 6: if you cannot pay, say so before the date**, not after.",
              "**Rule 7: every payment leaves a trace**, visible to the whole group.",
              "**Rule 8: the beneficiary keeps contributing** after receiving, until the last round.",
            ],
          },
        ],
      },
      {
        id: "imprevus",
        title: "Planning for the unexpected",
        blocks: [
          {
            list: [
              "**Rule 9: nobody leaves a tontine midway.** If a participant really cannot keep up, the group decides, by majority.",
              "**Rule 10: a newcomer catches up on past rounds**, and takes the last place.",
            ],
          },
          "These two rules may seem strict. Above all, they protect those still waiting for their turn.",
        ],
      },
      {
        id: "modele",
        title: "A tontine rules template to copy",
        blocks: [
          "Adapt these lines and share them with the group:",
          {
            list: [
              "Name of the tontine and list of participants.",
              "Contribution amount and payment date.",
              "Number of rounds and order of beneficiaries.",
              "What happens if someone is late.",
              "What happens if a participant can no longer contribute.",
              "Each participant's agreement, with the date.",
            ],
          },
        ],
      },
      {
        id: "avec-yua",
        title: "How Yua upholds the rules for you",
        blocks: [
          "The hardest part is not writing the rules, it is reminding a friend of them. **Yua** does it gently: the amount and the order are known to all, everyone sees who has contributed, and the pot can only be withdrawn by the round's beneficiary, when everyone has paid and the date has arrived.",
          "If a participant stops playing along, the creator can ask for them to be deactivated, and the majority confirms. Nobody has to be the bad guy. Ready to try? [Download Yua](/telecharger) and create your tontine for free.",
        ],
      },
    ],
    faq: [
      { question: "What should we do if a participant does not pay?", answer: "Talk to them in private first to understand and agree on a date. If it goes on, apply the rule set at the start and let the group decide by majority." },
      { question: "Do you need something in writing for a tontine between friends?", answer: "Yes, even something short. A message accepted by everyone, with the amount, the dates and the order of rounds, avoids many misunderstandings." },
      { question: "Can you leave a tontine midway?", answer: "In Yua, a participant does not leave a tontine on their own, to protect those who have not received yet. Their deactivation is requested by the creator and confirmed by the majority." },
    ],
    cta: { title: "Keep the tontine. And the friends.", text: "On Yua, the rules are known to all and the pot goes to the right person. All you have to do is contribute." },
  },

  "role-tresorier-association": {
    title: "The association treasurer's role: duties and good practice",
    metaTitle: "The role of an association treasurer: key duties",
    description:
      "The treasurer's duties, how roles are shared with the president and the auditor, and a method for keeping an association's treasury transparent.",
    category: "Association",
    tags: ["Treasurer", "Association", "Transparency", "Board"],
    keywords: ["association treasurer", "treasurer role", "treasurer duties", "association treasury", "association board", "treasurer report", "Yua app"],
    imageAlt: "An association's treasurer next to the group's accounts, visible to all members",
    hook: "Being treasurer means carrying everyone's money and, at times, a few people's suspicions. The best defence is not a long speech: it is accounts everyone can see.",
    takeaways: [
      "The treasurer collects, pays, records and reports.",
      "They should never be alone: the president approves, the auditor checks.",
      "Accounts open to all are their best protection.",
    ],
    sections: [
      {
        id: "missions",
        title: "What are the treasurer's duties?",
        blocks: [
          "An **association's treasurer** looks after the common money. Day to day, they have four duties:",
          {
            list: [
              "**Following contributions**: who is up to date, who needs a reminder.",
              "**Paying the expenses** decided by the board.",
              "**Keeping a trace** of everything that comes in and goes out, with the reason.",
              "**Reporting** to members, simply and regularly.",
            ],
          },
          "It is often the most exposed role on the board. One oversight, one missing sheet, and the questions pour in, even when everything is in order.",
        ],
      },
      {
        id: "bureau",
        title: "President, secretary, auditor: who does what?",
        blocks: [
          {
            table: {
              head: ["Role", "What they bring to the treasury"],
              rows: [
                ["President", "Sets the course and approves major expenses."],
                ["Treasurer", "Collects, pays and keeps the accounts up to date."],
                ["Secretary", "Keeps the record of decisions and the list of members."],
                ["Auditor", "Checks, with an independent eye."],
                ["Members", "Contribute, follow and ask questions."],
              ],
            },
          },
        ],
      },
      {
        id: "bonnes-pratiques",
        title: "6 good practices for a transparent treasury",
        blocks: [
          {
            steps: [
              "**Keep the association's money separate** from yours, always.",
              "**Write things down right away**, not at the end of the month.",
              "**Give every expense a reason** a new member would understand.",
              "**Set an amount above which the president gives approval.**",
              "**Keep receipts**, even as photos.",
              "**Share the balance before anyone asks.**",
            ],
          },
        ],
      },
      {
        id: "compte-rendu",
        title: "Presenting the accounts at a meeting in five minutes",
        blocks: [
          "No need for a long speech. Four figures are enough: the opening balance, total money in, total money out and today's balance. Add the two or three major expenses and what is planned next.",
          "Example: 300,000 FCFA to start, 240,000 FCFA in contributions, 150,000 FCFA in expenses. Balance: **390,000 FCFA**. Everyone follows.",
        ],
      },
      {
        id: "avec-yua",
        title: "Yua, the treasurer's ally",
        blocks: [
          "With the **Yua app**, contributions paid by Mobile Money are recorded by themselves, under each member's name. The balance is worked out live and every withdrawal carries its reason. Members no longer have to ask: they see.",
          "The president can set a limit on the treasurer's withdrawals. Above it, their approval is requested in the app. It is not mistrust, it is protection for both.",
          "A new board? The history stays in the group, and the new treasurer finds everything. To organise members' payments, also read [our guide to association contributions](/blog/cotisations-association).",
        ],
      },
    ],
    faq: [
      { question: "Can the treasurer withdraw money alone?", answer: "It depends on your rules. In Yua, the president and the treasurer can withdraw, and the board can set a limit above which the president's approval is needed." },
      { question: "Can the president also be the treasurer?", answer: "It is possible in small groups, but two people are better: one acts, the other approves. Check what your statutes say too." },
      { question: "What tool should a small association use for its treasury?", answer: "A notebook or a spreadsheet is fine to begin with. An app like Yua saves copying everything out, because payments and accounts are in the same place, visible to all members." },
    ],
    cta: { title: "Treasurer, sleep soundly.", text: "With Yua, the accounts speak for you: everything in, everything out and every reason is visible to the group." },
  },

  "epargne-collective-projet": {
    title: "Saving together: fund a wedding, back to school or a business",
    metaTitle: "Group savings: funding a project together",
    description:
      "Wedding, back to school, business, land: how group savings help fund a project, with worked examples in FCFA and a simple method.",
    category: "Savings",
    tags: ["Group savings", "Project", "Wedding", "Business"],
    keywords: ["group savings", "saving together", "fund a project", "wedding savings", "back to school savings", "group kitty", "Yua", "Yua app"],
    imageAlt: "A smiling young woman surrounded by her projects: a shop, studies, a wedding and a house",
    hook: "The project is there, and so is the drive. What is missing is the money. What if the answer was not earning more, but moving forward together? As a group, a large sum becomes a series of small steps.",
    takeaways: [
      "Together, you stick to your goals better than alone.",
      "A tontine suits personal projects, a common fund suits a shared one.",
      "Start from the date and the budget to work out the contribution.",
    ],
    sections: [
      {
        id: "pourquoi",
        title: "Why group savings work better",
        blocks: [
          "Saving alone takes willpower every month, and there is always a good reason to dip into it. In a group, you have made a commitment: the others count on you, and you move forward together.",
          "That is the whole strength of **group savings**: the regular date replaces willpower.",
        ],
      },
      {
        id: "deux-formules",
        title: "Tontine or common fund: which one for your project?",
        blocks: [
          {
            list: [
              "**Everyone has their own project** (stock, a driving licence, rent): choose a [tontine](/blog/comment-fonctionne-une-tontine). Everyone receives the pot in turn.",
              "**The group has a shared project** (a family celebration, a village borehole, equipment): choose a common fund, run by a small board.",
            ],
          },
          "The **Yua** app offers both: a tontine, or an organisation with its president and treasurer.",
        ],
      },
      {
        id: "calculer",
        title: "Working out the right contribution",
        blocks: [
          "One formula: **budget ÷ number of people ÷ number of months**.",
          {
            table: {
              head: ["Project", "Budget", "Group", "Duration", "Per person per month"],
              rows: [
                ["Family celebration", "600,000 FCFA", "10 people", "6 months", "10,000 FCFA"],
                ["Association equipment", "1,200,000 FCFA", "20 people", "12 months", "5,000 FCFA"],
                ["Joint wedding gift", "300,000 FCFA", "15 people", "4 months", "5,000 FCFA"],
              ],
            },
          },
          "Does the result look too high? Extend the duration or invite one or two more people, rather than forcing the amount.",
        ],
      },
      {
        id: "idees",
        title: "4 projects to fund as a group",
        blocks: [
          {
            list: [
              "**Back to school.** Start a tontine between parents in January, with rounds that fall before September.",
              "**The wedding.** Family and friends contribute to one fund, and the couple know what they can count on.",
              "**The business.** Between traders, the pot lets you buy in bulk, at the right time.",
              "**Land or a house.** Over several successive tontines, each pot funds one stage.",
            ],
          },
        ],
      },
      {
        id: "methode",
        title: "Start your group savings with Yua",
        blocks: [
          {
            steps: [
              "**Name the project**: “Back to school 2027” motivates more than “Savings”.",
              "**Create the group** in Yua app and invite participants with a simple link.",
              "**Set the contribution** and its rhythm.",
              "**Follow the balance together**: watching it grow is the best motivation.",
            ],
          },
          { tip: "Yua pays no interest and promises no gain: the group's savings are exactly what the group has paid in, minus what it has withdrawn." },
        ],
      },
    ],
    faq: [
      { question: "How can we save as a group without a bank account?", answer: "With a Mobile Money service, a phone number is enough. In Yua, each member contributes with Wave and follows the group's balance on their phone." },
      { question: "What is the best way to save for a wedding?", answer: "Set the budget and the date, divide by the number of participants and months, then open a common fund that all contributors can follow." },
      { question: "Are group savings risky?", answer: "The main risk is choosing the wrong partners or lacking oversight. Surround yourself with people you trust, write down the rules and keep accounts visible to all." },
    ],
    cta: { title: "The project is ready. So is the group.", text: "Give it a name, invite the people close to you on Yua and watch the balance grow together." },
  },
};
