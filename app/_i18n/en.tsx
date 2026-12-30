import Link from "next/link";
import { site } from "../_lib/site";
import type { Dictionary } from "./fr";
import type { FaqCategory, LegalSection, LinkItem, SimulatorText } from "./types";

/*
 * Textes anglais du site, même forme que le dictionnaire français (`Dictionary`) et mêmes termes que l'application traduite
 * (`values/strings.xml`, `en.lproj` : « Withdraw the pot », « Credited to the group », « Confirmed / In progress / Failed »…).
 */

const nav: LinkItem[] = [
  { href: "/#fonctionnalites", label: "Features" },
  { href: "/#tarifs", label: "Pricing" },
  { href: "/securite", label: "Trust" },
  { href: "/tutoriels", label: "Tutorials" },
  { href: "/blog", label: "Blog" },
  { href: "/aide", label: "Help" },
];

const simulator: SimulatorText = {
  title: "Work out your contribution",
  badge: "Example",
  servicesLabel: "Pay with",
  soon: "Coming soon",
  amountLabel: "Your contribution",
  hint: "From 100 to 2,000,000 FCFA.",
  errors: {
    EMPTY: "Enter an amount.",
    NOT_INTEGER: "Whole francs only, no decimals.",
    TOO_LOW: "At least 100 FCFA.",
    TOO_HIGH: "At most 2,000,000 FCFA per deposit.",
    NOT_MULTIPLE_OF_5: "The amount must be a multiple of 5.",
  },
  credited: "Credited to the group",
  provision: "Payment service fee: Wave, MTN, OM or Moov (1%)",
  reserve: "Operation fee (0.5%)",
  total: "Total paid",
};

const faq: FaqCategory[] = [
  {
    id: "demarrer",
    title: "Getting started",
    summary: "Create your account, a group, invite your members.",
    entries: [
      {
        question: "How do I create my account?",
        answer:
          "Enter your phone number and the code you receive by SMS: that's it. Yua recognises your number, whether you're new or not. Then choose your PIN code; your name and photo are optional.",
      },
      {
        question: "Do I need a password?",
        answer: "No, nothing to remember: your number and your PIN code are enough. You can even open Yua with your fingerprint or Face ID.",
      },
      {
        question: "How do I create a group?",
        answer:
          "From the group list, tap “New group”, choose a tontine or an organisation (mutual or association), then give it a name, a description and, if you wish, a logo. You become the president of an organisation, or a participant and the creator of a tontine.",
      },
      {
        question: "How do I invite members?",
        answer:
          "From the group, invite your contacts who already use Yua, enter a number, or simply share a link. The invited person accepts, and they're in.",
      },
    ],
  },
  {
    id: "cotisations",
    title: "Contributions & payments",
    summary: "Paying, what it costs, following your payment.",
    entries: [
      {
        question: "Which services can I pay with?",
        answer: "With Wave from today. Orange Money, MTN MoMo and Moov Money are coming soon.",
      },
      {
        question: "How much does Yua cost?",
        answer:
          "Creating your account and your group is free, with no subscription. A small contribution is only added when you pay in: 1% for the payment service's fee (Wave, MTN MoMo, Orange Money or Moov Money), and a 0.5% operation fee. You see it before you confirm, and your group always receives the full amount.",
      },
      {
        question: "What amounts can I pay in?",
        answer: "From 100 to 2,000,000 FCFA per payment. In a tontine, the contribution amount is set from the start by its creator.",
      },
      {
        question: "My payment is “In progress”: what should I do?",
        answer:
          "Nothing: confirmation sometimes takes a few moments, and the status updates by itself. If the payment doesn't go through, “Try again” restarts it in one tap. Support is always reachable, with the reference shown on the operation.",
      },
      {
        question: "Can I pay for another member?",
        answer: "Yes: when depositing, choose the beneficiary member. The deposit counts for them, and the journal shows who paid for whom.",
      },
      {
        question: "Can I pay several periods at once?",
        answer: "Yes, if your organisation's contribution allows it: up to 12 periods in a single deposit, within the 2,000,000 FCFA limit.",
      },
    ],
  },
  {
    id: "retraits",
    title: "Withdrawals",
    summary: "Who withdraws, how much, and how.",
    entries: [
      {
        question: "Who can withdraw the group's money?",
        answer:
          "In a mutual or an association, the president and the treasurer. In a tontine, the round's beneficiary, when their turn comes.",
      },
      {
        question: "Does a withdrawal cost anything?",
        answer:
          "No: the group withdraws exactly the amount requested, with nothing extra. The payment service's commission is already covered by the 1% paid with contributions.",
      },
      {
        question: "What is the minimum withdrawal?",
        answer: "500 FCFA. In a tontine, the round's pot is paid out in full to its beneficiary.",
      },
      {
        question: "Why is my withdrawal waiting for the president's approval?",
        answer:
          "The board can set a ceiling on the treasurer's withdrawals: above it, the president gives the go-ahead. Without an answer within 24 hours, the request expires, with no money moved.",
      },
      {
        question: "Why does the app ask for my PIN code?",
        answer:
          "So that only you can confirm a withdrawal: a PIN code or your fingerprint, and it's done.",
      },
    ],
  },
  {
    id: "tontines",
    title: "Tontines",
    summary: "Rounds, order of beneficiaries, pot.",
    entries: [
      {
        question: "How is the order of beneficiaries set?",
        answer:
          "The creator chooses: they set the order themselves, approve an order suggested by Yua, or let chance decide at each round. Everyone sees it, and it no longer moves once the first round's money has been collected.",
      },
      {
        question: "When can I withdraw my pot?",
        answer:
          "As soon as everyone has contributed for your round and its date has come. Yua lets you know: “It's your turn!”, and a “Withdraw the pot” button is waiting for you.",
      },
      {
        question: "Can someone join a tontine that has already started?",
        answer: "Yes, as long as nobody has withdrawn their pot yet. The newcomer catches up on contributions from the first round and joins the end of the order.",
      },
      {
        question: "What if a participant stops playing by the rules?",
        answer:
          "To protect everyone, nobody leaves a tontine halfway through. The creator can request a participant's deactivation, which the majority confirms. Contributions already paid remain with the tontine.",
      },
      {
        question: "How does a tontine end?",
        answer: "When the last round is paid out. Everyone is notified and gets a full summary: rounds, amounts collected and paid out, beneficiaries.",
      },
    ],
  },
  {
    id: "organisations",
    title: "Mutuals & associations",
    summary: "Roles, contributions, presidency.",
    entries: [
      {
        question: "Which roles exist in an organisation?",
        answer:
          "President, secretary, treasurer, auditor and member, just like your board. The president has a hand in everything, and everyone acts according to their role in the group.",
      },
      {
        question: "How do we change president?",
        answer: "The president hands over to another member themselves, in a few seconds. All members are informed.",
      },
      {
        question: "Can I delete a group?",
        answer: "Yes, once its balance is zero and its operations are complete; for a tontine, once the last round is paid out. Everyone keeps their history.",
      },
    ],
  },
  {
    id: "compte",
    title: "My account",
    summary: "Number, PIN code, account deletion.",
    entries: [
      {
        question: "How do I change my phone number?",
        answer: "From the Account page, “Change number”. You keep your account, your groups and all your history.",
      },
      {
        question: "I forgot my PIN code.",
        answer: "Tap “Forgot your PIN code?”: a code is sent to you by SMS, and you choose a new PIN code.",
      },
      {
        question: "How do I delete my account?",
        answer:
          "From the Account page, “Request account deletion”: support takes care of it. So that nobody is left hanging, it happens once your commitments are wrapped up (presidency handed over, tontine over, operations complete). Your past operations remain in the groups' history, under the name “Deleted account”.",
      },
      {
        question: "Can I view my groups offline?",
        answer: "Yes: your groups, their balance and their latest operations remain viewable, even without a network.",
      },
    ],
  },
];

const terms: LegalSection[] = [
  {
    id: "objet",
    title: "Purpose",
    body: (
      <>
        <p>
          These terms govern the use of the Yua mobile app and of the yua-app.io website, published and operated by{" "}
          {site.company.name}. Yua lets tontines,
          mutuals and associations follow their group&apos;s money: balances, contributions, withdrawals and tontine rounds, visible to the
          members.
        </p>
        <p>
          Yua is a tracking and transparency tool. Payments are carried out by third-party mobile payment services; Yua is neither a bank nor
          a credit institution, pays no interest and grants no loans.
        </p>
        <p>By creating an account, you accept these terms.</p>
      </>
    ),
  },
  {
    id: "editeur",
    title: "Publisher and operator",
    body: (
      <>
        <p>
          Yua is published and operated by <strong>{site.company.name}</strong>, a limited liability company
          (SARL) with a share capital of {site.company.capital.en}, registered in Côte d&apos;Ivoire with the Trade and
          Personal Property Credit Register (RCCM) under number {site.company.rccm}. Yua is a product of {site.publisher}, a brand of{" "}
          {site.company.name} specialising in publishing and building apps and software solutions.
        </p>
        <p>
          These terms are a contract between you and {site.company.name}. Where they set out a right, a commitment or a liability of “Yua”, it is
          that of {site.company.name}. See also the <Link href="/en/mentions-legales">legal notice</Link>.
        </p>
      </>
    ),
  },
  {
    id: "compte",
    title: "Account and access",
    body: (
      <ul>
        <li>An account is tied to a phone number, confirmed by a one-time code sent by SMS.</li>
        <li>Your name and profile photo are optional. You can change them at any time, as well as your number.</li>
        <li>
          You choose a 4-digit PIN code, which locks the app and confirms your withdrawals. You are responsible for keeping it, and your phone,
          confidential. After 5 errors, it is blocked and is reset with an SMS code.
        </li>
        <li>Notify support without delay if you lose your phone or notice suspicious use of your account.</li>
      </ul>
    ),
  },
  {
    id: "groupes",
    title: "Groups, roles and invitations",
    body: (
      <>
        <p>A group is a tontine or an organisation (mutual or association).</p>
        <ul>
          <li>
            In an organisation, there is always one single president, who holds the rights of the secretary, the treasurer and the auditor.
            Everyone&apos;s rights depend on their role in that group and are checked at every operation.
          </li>
          <li>In a tontine, all participants are equal; its creator sets the contribution and the order of beneficiaries.</li>
          <li>
            An invitation can only be sent to a person who already has a Yua account, and only takes effect once accepted. An invitation link
            is valid for 24 hours and only opens with a signed-in account.
          </li>
          <li>In a tontine, only the creator invites, and memberships close at the first successful withdrawal, links already shared included.</li>
          <li>
            A member does not leave a group on their own: in an organisation, they can be removed by a sufficiently authorised member; in a
            tontine, their deactivation is requested by the creator and confirmed by the majority of participants.
          </li>
          <li>Removing or deactivating a member never deletes the history of their operations.</li>
        </ul>
        <p>
          Your group&apos;s internal rules (amounts, due dates, any penalties) are a matter for its members. Yua makes them visible but does
          not settle disputes between members.
        </p>
      </>
    ),
  },
  {
    id: "operations",
    title: "Deposits and withdrawals",
    body: (
      <ul>
        <li>
          A deposit is a whole amount from 100 to 2,000,000 FCFA, in multiples of 5. It is paid through a mobile payment service open in the
          app and counted for the chosen beneficiary member (yourself by default). Check the beneficiary before paying: it cannot be changed
          afterwards.
        </li>
        <li>
          A deposit is only credited to the group once the payment service confirms it. While the outcome is unknown, it stays “In
          progress”; it is never declared failed without checking.
        </li>
        <li>
          In an organisation, only the president and the treasurer withdraw, from 500 FCFA, in multiples of 5, to a mobile payment number. The
          treasurer&apos;s withdrawals may be subject to limits and, above a threshold, to the president&apos;s approval; a request not
          approved expires after 24 hours.
        </li>
        <li>A withdrawal cannot exceed the group&apos;s balance, which is never negative.</li>
        <li>
          The author of a withdrawal is responsible for the recipient number they enter. Once paid out by the payment service, a withdrawal can
          be neither cancelled nor recovered by Yua.
        </li>
        <li>
          A failed, rejected or expired withdrawal costs the group nothing: its amount is returned to the balance. A failed deposit is visible
          to its author only and credits nothing.
        </li>
        <li>Every withdrawal is confirmed with your PIN code or your biometrics.</li>
        <li>
          Every operation carries a unique reference and remains visible in the group&apos;s journal, with its author, amount, date and status.
        </li>
      </ul>
    ),
  },
  {
    id: "frais",
    title: "Fees",
    body: (
      <>
        <p>Opening an account and creating a group are free. Only a deposit carries fees, in two parts:</p>
        <ul>
          <li>
            the payment service fee (1% by default), set aside for the group, in its withdrawal provision, to cover the commission of the
            service used (Wave, MTN MoMo, Orange Money or Moov Money) on its withdrawals;
          </li>
          <li>the operation fee (0.5% by default), which pays Yua for its service.</li>
        </ul>
        <p>
          Each part is rounded up to the next franc and paid on top of the amount: the group is credited with the full amount. Rates may
          change; the applicable fees are always shown before a deposit is confirmed, and any change between display and confirmation is
          flagged before any payment.
        </p>
        <p>
          A withdrawal costs the member nothing: the payment service&apos;s commission is taken from the group&apos;s withdrawal provision. A
          withdrawal is refused if this provision does not cover it.
        </p>
      </>
    ),
  },
  {
    id: "tontines",
    title: "Tontine rules",
    body: (
      <ul>
        <li>The contribution amount and frequency are set by the creator and no longer change once the first deposit is received.</li>
        <li>
          The order of beneficiaries is defined by the creator, generated by Yua then approved, or drawn by lot at each round. It is visible to
          everyone and fixed once the first round&apos;s money has been collected.
        </li>
        <li>The next round opens once the current round&apos;s money has been collected.</li>
        <li>
          Only a round&apos;s beneficiary withdraws that round&apos;s money, once all the round&apos;s contributions are confirmed and its due
          date is reached. The only exception: the creator withdraws the round of a participant deactivated during their round.
        </li>
        <li>Membership closes at the first successful withdrawal. The tontine ends with the payout of the last round.</li>
      </ul>
    ),
  },
  {
    id: "services-paiement",
    title: "Payment services",
    body: (
      <>
        <p>
          Payments go through mobile payment services (Wave today; Orange Money, MTN MoMo and Moov Money announced). Their use is subject to
          their own terms. A service may be suspended in either direction, in particular for maintenance or when its reserve no longer allows
          payouts.
        </p>
        <p>
          Yua is not responsible for a payment service&apos;s unavailability or error, but checks the outcome of every operation with it and may
          settle an operation left unanswered, after review and with a recorded reason.
        </p>
      </>
    ),
  },
  {
    id: "operations-incidents",
    title: "Pending, failed or disputed operations",
    body: (
      <>
        <p>Every operation shows its status in the group&apos;s journal and in its details:</p>
        <ul>
          <li>
            <strong>Confirmed</strong>: the payment service has confirmed the operation; the group&apos;s balance is up to date.
          </li>
          <li>
            <strong>In progress</strong>: the outcome is not known yet. Confirmation usually takes a few minutes. Yua queries the payment
            service itself and updates the operation: do not pay a second time.
          </li>
          <li>
            <strong>Failed</strong>: the operation did not go through. A failed deposit credits nothing and incurs no fees; you can make it
            again, with the same service or another one.
          </li>
          <li>
            <strong>Awaiting approval</strong>: a treasurer&apos;s withdrawal submitted to the president, who accepts or rejects it within 24
            hours; once rejected (“Rejected”) or left unanswered (“Expired”), the request returns its amount to the group&apos;s balance.
          </li>
          <li>
            <strong>Cancelled</strong>: an operation closed by support after checking with the payment service.
          </li>
        </ul>
        <p>Contact support (see “Support and complaints”) if:</p>
        <ul>
          <li>a deposit or a withdrawal stays “In progress” for more than 24 hours;</li>
          <li>your payment account was debited while the deposit failed or does not appear;</li>
          <li>a withdrawal is “Confirmed” but the recipient received nothing;</li>
          <li>you do not recognise an operation made in your name or in your group.</li>
        </ul>
        <p>
          Support checks the actual outcome with the payment service. If the payment is confirmed, the operation is confirmed and the group
          credited; if the service confirms that no payment took place, the operation is cancelled. Yua never changes an operation on a mere
          statement: the decision follows the payment service&apos;s answer. Each settlement is made only once, with a reason, and remains
          recorded.
        </p>
        <p>
          A dispute between members of a group (amount owed, withdrawal deemed improper, order of rounds…) is settled among them: the
          group&apos;s journal is authoritative for the operations recorded, and Yua discloses them to authorities that request them within a
          legal framework.
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Support and complaints",
    body: (
      <>
        <p>To contact support:</p>
        <ul>
          <li>in the app, Menu → Write to us, through the form or on WhatsApp;</li>
          <li>
            by email at <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or by phone at{" "}
            <a href={`tel:${site.supportPhone}`}>{site.supportPhoneLabel}</a>.
          </li>
        </ul>
        <p>
          Every request gets a reference of the form SUP-XXXXXX: immediately through the form, or as soon as support records a request received
          on WhatsApp, by phone or by email. Quote it in your exchanges.
        </p>
        <p>
          <strong>Time limits.</strong> A complaint about an operation must be made within 30 days of its date: beyond that, checking it with
          the payment service may no longer be possible. Support answers within 3 business days; when the answer depends on the payment
          service, it keeps you informed until the decision. Report the loss of your phone or suspicious use of your account without delay.
        </p>
        <p>
          <strong>What to provide.</strong> For a complaint to be checked, give:
        </p>
        <ul>
          <li>the operation&apos;s reference (TX-…), shown in its details;</li>
          <li>the group&apos;s name, the date and time, the amount;</li>
          <li>the phone number that paid or was due to receive the money;</li>
          <li>
            the payment service&apos;s receipt or SMS, with its transaction identifier; attach a screenshot of it (3 at most) to the form, or send
            it on WhatsApp.
          </li>
        </ul>
        <p>
          Support will never ask for your PIN code, a code received by SMS or the secret code of your payment account: do not share them with
          anyone.
        </p>
      </>
    ),
  },
  {
    id: "usage",
    title: "Acceptable use",
    body: (
      <>
        <p>You agree not to use Yua:</p>
        <ul>
          <li>for any illegal activity, including money laundering or financing illicit activities;</li>
          <li>to deceive the members of a group or impersonate another person;</li>
          <li>to disrupt the service or attempt to access other people&apos;s data.</li>
        </ul>
        <p>
          In case of breach, fraudulent use or at the request of an authority, Yua may deactivate an account. A deactivated account can no
          longer sign in; it may be reactivated after review. Following a complaint, Yua support may replace the president of an organisation
          or the creator of a tontine; this change is recorded and announced to the members.
        </p>
      </>
    ),
  },
  {
    id: "suppression",
    title: "Account deletion",
    body: (
      <>
        <p>
          You can request the deletion of your account from the app (Account → Request account deletion). It is refused while you preside over
          an organisation, take part in an ongoing tontine, or are the author or beneficiary of a transaction in progress.
        </p>
        <p>
          Deletion anonymises your account: your name is replaced with “Deleted account” and your number is released. Past operations remain in
          the groups&apos; history, for the traceability owed to the other members.
        </p>
      </>
    ),
  },
  {
    id: "responsabilite",
    title: "Availability and liability",
    body: (
      <p>
        Yua strives to keep the service available at all times, without being able to guarantee it: maintenance, network outages or payment
        service incidents may interrupt it. Offline, the app shows the latest data received, read-only. Yua is not liable for decisions made by
        the members of a group or for commitments they make to one another, nor for a loss due to a wrongly entered number or beneficiary,
        to sharing your PIN code or a code received by SMS, or to an operation reported after the complaint time limit.
      </p>
    ),
  },
  {
    id: "donnees",
    title: "Personal data",
    body: (
      <p>
        How your data is processed is described in the <Link href="/en/privacy">privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "modifications",
    title: "Changes to these terms",
    body: (
      <p>
        These terms may change. The date of the last update appears at the top of the page; any significant change will be announced in the
        app before it takes effect. Continuing to use Yua after that date means you accept it.
      </p>
    ),
  },
  {
    id: "droit-applicable",
    title: "Governing law and contact",
    body: (
      <>
        <p>
          These terms are governed by Ivorian law. In the event of a dispute, an amicable solution will be sought with support before any action
          before the competent courts of Abidjan.
        </p>
        <p>
          Contact: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> · WhatsApp{" "}
          <a href={site.whatsAppUrl} target="_blank" rel="noopener noreferrer">
            {site.supportPhoneLabel}
          </a>
          .
        </p>
      </>
    ),
  },
];

const privacy: LegalSection[] = [
  {
    id: "responsable",
    title: "Data controller",
    body: (
      <>
        <p>
          The controller of your personal data is <strong>{site.company.name}</strong>, a limited liability company
          (SARL) with a share capital of {site.company.capital.en}, registered in Côte d&apos;Ivoire with the Trade
          and Personal Property Credit Register (RCCM) under number {site.company.rccm}. It decides why and how your data is used, and is
          accountable for protecting it.
        </p>
        <p>
          {site.company.name} publishes and operates Yua under its brand {site.publisher}. In this policy, “Yua” and “we” mean{" "}
          {site.company.name} where the use of your data is concerned.
        </p>
        <p>
          For any question or to exercise your rights: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> or{" "}
          <a href={`tel:${site.supportPhone}`}>{site.supportPhoneLabel}</a>. See also the{" "}
          <Link href="/en/mentions-legales">legal notice</Link>.
        </p>
      </>
    ),
  },
  {
    id: "donnees",
    title: "Data collected",
    body: (
      <>
        <ul>
          <li>
            <strong>Account</strong>: phone number; name and profile photo if you add them; optional bio.
          </li>
          <li>
            <strong>Security</strong>: a protected version of your PIN code, never the code itself.
            Your fingerprint or face never leave your phone.
          </li>
          <li>
            <strong>Groups</strong>: groups, roles, membership dates, invitations sent and received.
          </li>
          <li>
            <strong>Operations</strong>: amount, fees, date, reason, status, beneficiary, payment service, payer or recipient number and the
            operator&apos;s reference.
          </li>
          <li>
            <strong>Notifications</strong>: what lets us send notifications to your phone.
          </li>
          <li>
            <strong>Support</strong>: the content of your requests and, for a problem report or a complaint, the screenshots you attach.
          </li>
          <li>
            <strong>Analytics and stability</strong>: anonymous usage statistics and error reports.
          </li>
        </ul>
        <p>Yua collects no identity document, no bank details and no location.</p>
      </>
    ),
  },
  {
    id: "contacts",
    title: "Your contacts",
    body: (
      <p>
        If you allow it, the app reads the numbers in your address book to show you which ones have a Yua account and let you invite them.
        These numbers are only used for this comparison: they are neither kept nor recorded. You can also invite by
        entering a number, without giving access to your contacts.
      </p>
    ),
  },
  {
    id: "finalites",
    title: "Why we use them",
    body: (
      <ul>
        <li>To create and secure your account, sign you in and confirm your sensitive operations.</li>
        <li>To run your groups: journal, balance, contributions, tontine rounds, withdrawals and their approvals.</li>
        <li>To carry out and check payments with the mobile payment services.</li>
        <li>To notify you of an operation, an invitation or your tontine turn.</li>
        <li>To answer your support requests and handle complaints.</li>
        <li>To prevent fraud, ensure financial traceability and meet our legal obligations.</li>
        <li>To fix crashes and improve the app.</li>
      </ul>
    ),
  },
  {
    id: "visibilite",
    title: "Who sees what",
    body: (
      <ul>
        <li>
          The members of a group see that group&apos;s operations: author, beneficiary, amount, date, reason and status, as well as the
          members&apos; names and photos.
        </li>
        <li>A failed deposit is only visible to its author.</li>
        <li>The number to which an organisation&apos;s withdrawal is paid is only visible to the president, the treasurer and its author.</li>
        <li>A member&apos;s profile details are only visible to the group&apos;s authorised roles.</li>
        <li>
          Yua administrators access the data needed for support, the supervision of operations and fraud prevention, according to their
          permissions; each of their actions is recorded in an audit log that cannot be altered.
        </li>
      </ul>
    ),
  },
  {
    id: "partage",
    title: "Sharing with third parties",
    body: (
      <>
        <p>Yua does not sell your data and shows no advertising. It is only shared with the providers needed for the service:</p>
        <ul>
          <li>the mobile payment services, to carry out and check your deposits and withdrawals;</li>
          <li>ChapChapSend, which sends the confirmation codes by SMS: it receives your phone number and the code;</li>
          <li>Google Firebase, for notifications, usage statistics and crash reports;</li>
          <li>YouTube, only when you start a video tutorial.</li>
        </ul>
        <p>The advertising identifier and ad personalisation are turned off. Your data may also be disclosed to an authority lawfully requesting it.</p>
      </>
    ),
  },
  {
    id: "conservation",
    title: "Retention",
    body: (
      <ul>
        <li>Account data is kept as long as the account exists.</li>
        <li>
          Financial operations and the audit log are kept permanently, including after a member leaves or a group is deleted: this is the
          traceability guarantee owed to the other members.
        </li>
        <li>
          Screenshots attached to support requests are erased 90 days after the request is closed, and immediately if the account is deleted.
          The request&apos;s text and history are kept.
        </li>
        <li>Confirmation codes expire after 2 minutes and can only be used once.</li>
      </ul>
    ),
  },
  {
    id: "securite",
    title: "Security",
    body: (
      <p>
        Your exchanges with Yua are protected. Your sign-in is kept safe on your phone, the information shown offline is protected by
        the phone, and your PIN code is never stored as is. See also the <Link href="/en/securite">Trust</Link> page.
      </p>
    ),
  },
  {
    id: "droits",
    title: "Your rights",
    body: (
      <>
        <p>At any time, you can:</p>
        <ul>
          <li>view and change your name, photo and number from the Account page;</li>
          <li>withdraw access to contacts or notifications in your phone&apos;s settings;</li>
          <li>request a copy of your data, its correction, or object to a processing, by writing to support;</li>
          <li>
            request the deletion of your account (Account → Request account deletion): your account is anonymised, and your past operations
            remain in the groups&apos; history under the name “Deleted account”.
          </li>
        </ul>
        <p>If you believe your rights are not respected, you may refer the matter to Côte d&apos;Ivoire&apos;s personal data protection authority (ARTCI).</p>
      </>
    ),
  },
  {
    id: "site",
    title: "This website",
    body: (
      <p>
        The yua-app.io website sets no analytics or advertising cookie. Tutorial
        videos only load when you start them.
      </p>
    ),
  },
  {
    id: "modifications",
    title: "Changes",
    body: (
      <p>
        This policy may change along with the app. The date of the last update appears at the top of the page; any significant change will be
        announced in the app. See also the <Link href="/en/terms">terms of use</Link>.
      </p>
    ),
  },
];

const legalNotice: LegalSection[] = [
  {
    id: "editeur",
    title: "Publisher",
    body: (
      <>
        <p>
          The yua-app.io website and the Yua mobile app are published and operated by <strong>{site.company.name}</strong>, a limited liability company
          (SARL) with a share capital of {site.company.capital.en}, registered
          in Côte d&apos;Ivoire with the Trade and Personal Property Credit Register (RCCM) under number {site.company.rccm}.
        </p>
        <p>
          Yua is a product of {site.publisher}, a brand of {site.company.name} specialising in publishing and building apps and software
          solutions.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <ul>
        <li>
          Email: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
        </li>
        <li>
          Phone: <a href={`tel:${site.supportPhone}`}>{site.supportPhoneLabel}</a>
        </li>
        <li>
          WhatsApp:{" "}
          <a href={site.whatsAppUrl} target="_blank" rel="noopener noreferrer">
            {site.supportPhoneLabel}
          </a>
        </li>
      </ul>
    ),
  },
  {
    id: "activite",
    title: "Nature of the service",
    body: (
      <p>
        Yua is a tracking and transparency tool for tontines, mutuals and associations. {site.company.name} is neither a bank nor a credit
        institution: payments are carried out by third-party mobile payment services. The rules of use and the fees are described in the{" "}
        <Link href="/en/terms">terms of use</Link>.
      </p>
    ),
  },
  {
    id: "propriete-intellectuelle",
    title: "Intellectual property",
    body: (
      <>
        <p>
          Unless otherwise stated, the Yua name and logo, the {site.publisher} brand, and the texts, visuals, videos and software of the website
          and the app belong to {site.company.name}. Any reproduction, modification or distribution, in whole or in part, without its written
          permission is prohibited, except where the law allows it.
        </p>
        <p>The names and logos of the payment services, app stores and other third parties mentioned remain the property of their owners.</p>
      </>
    ),
  },
  {
    id: "donnees",
    title: "Personal data",
    body: (
      <p>
        {site.company.name} is the controller of Yua users&apos; personal data. The data collected, how it is used and your rights are described in
        the <Link href="/en/privacy">privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "liens",
    title: "Links to other websites",
    body: (
      <p>
        The website links to third-party services (app stores, WhatsApp, YouTube). {site.company.name} does not control their content and is not
        responsible for it.
      </p>
    ),
  },
  {
    id: "droit-applicable",
    title: "Governing law",
    body: <p>The website and this legal notice are governed by Ivorian law.</p>,
  },
];

export const en: Dictionary = {
  locale: "en",
  numberLocale: "en-US",
  meta: {
    title: "Yua app: tontine, mutual, association — Clear. Transparent. Reliable.",
    template: "%s · Yua",
    description:
      "Yua app helps you run a tontine, mutual or association: every member sees the group's money live, like a conversation. Clear. Transparent. Reliable.",
    keywords: ["Yua", "Yua app", "tontine app", "online tontine", "manage a tontine", "mutual aid group", "association contributions", "group savings app", "Mobile Money", "Ivory Coast"],
    imageAlt: "The Yua app on a phone, showing a group's contributions",
    ogLocale: "en_US",
    ogAlternateLocale: "fr_CI",
  },
  skipLink: "Skip to content",
  header: {
    home: "Yua, home",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open the menu",
    download: "Get the app",
    language: "Language",
  },
  nav,
  footer: {
    columns: [
      {
        title: "Product",
        links: [
          { href: "/#fonctionnalites", label: "Features" },
          { href: "/#tarifs", label: "Pricing" },
          { href: "/securite", label: "Trust" },
          { href: "/#telecharger", label: "Get the app" },
        ],
      },
      {
        title: "Legal",
        links: [
          { href: "/terms", label: "Terms of use" },
          { href: "/privacy", label: "Privacy policy" },
          { href: "/mentions-legales", label: "Legal notice" },
        ],
      },
      {
        title: "Support",
        links: [
          { href: "/aide", label: "Help center" },
          { href: "/tutoriels", label: "Video tutorials" },
          { href: "/blog", label: "Blog" },
          { href: "/a-propos", label: "About & contact" },
        ],
      },
    ],
    rights: `A brand of ${site.company.name}. All rights reserved.`,
    tagline: "Clear. Transparent. Reliable.",
  },
  status: { success: "Confirmed", pending: "In progress", failed: "Failed" },
  stores: { appStore: "Download on", googlePlay: "Get it on" },
  download: {
    metaTitle: "Download Yua app for Android and iPhone",
    metaDescription:
      "Download the Yua app for free on Google Play and the App Store, and run your tontine, mutual or association from your phone.",
    tag: "Yua on your phone",
    title: "Download Yua on your phone",
    intro: "Scan this code with your phone camera, or pick your store.",
    qrLabel: "QR code to download Yua",
  },
  notFound: {
    title: "Page not found.",
    text: "This address does not lead to any Yua page.",
    home: "Back to home",
  },
  home: {
    hero: {
      tag: "Clear. Transparent. Reliable.",
      title: "The group's money, visible to all.",
      text: "No more notebooks, screenshots and “did you pay?”. With Yua, every contribution and every withdrawal of your tontine, mutual or association shows up live, like a message.",
      download: "Get the app",
      discover: "Discover Yua",
      sms: "Sign up with one SMS",
      mobileMoney: "Mobile Money operations",
    },
    phone: {
      group: "Hope Mutual",
      initials: "HM",
      kind: "24 members",
      live: "Live",
      balanceLabel: "Group balance",
      balance: "1,245,000 FCFA",
      balanceNote: "Visible to all members",
      today: "Today",
      member: "Aïcha Traoré",
      contribution: "+10,000 FCFA",
      memberDetails: "Periodic contribution",
      treasurer: "Koffi Yao · Treasurer",
      expense: "−75,000 FCFA",
      expenseDetails: "Expense · Health support",
      you: "You",
      myDetails: "Periodic contribution",
      pay: "Pay my contribution",
    },
    fees: {
      eyebrow: "Pricing",
      title: "Free to start. Clear after that.",
      text: "Creating your account and your group costs nothing, and there is no subscription. A small contribution is only added when you pay in, shown before you pay: your group always receives the full amount.",
      withdrawalsEyebrow: "Withdrawals",
      withdrawalsTitle: "Withdrawing costs nothing",
      withdrawalsText: "The group withdraws exactly the amount requested, with nothing extra: the payment service's commission is already covered.",
      statusesEyebrow: "Live",
      statusesTitle: "You know where your money is",
      statusesText: "Every payment shows its status in real time, and the whole group sees it.",
    },
    simulator,
    features: {
      eyebrow: "Why Yua",
      title: "The rigour of a ledger, the simplicity of a messaging app.",
      items: [
        {
          title: "Everyone sees everything",
          text: "Every contribution and every withdrawal appears in the group, live, like a message: who, how much, when and why.",
        },
        {
          title: "Tontines without arguments",
          text: "The order of rounds is known to all, and the pot goes to the right person, at the right time.",
        },
        {
          title: "A well-organised board",
          text: "President, secretary, treasurer: in your mutual or association, everyone has their role, and members follow the accounts without waiting for the meeting.",
        },
        {
          title: "The president stays in control",
          text: "They set the treasurer's rules: above the amount chosen, a withdrawal waits for their go-ahead.",
        },
        {
          title: "As simple as an SMS",
          text: "No password: your number is enough. A PIN code or your fingerprint, and you're in the app.",
        },
        {
          title: "Your group ready in minutes",
          text: "Invite your contacts, a number, or share a link: your members join you in one tap.",
        },
      ],
      extras: [
        "Your whole history, found in an instant.",
        "A notification for every contribution, withdrawal and tontine round.",
        "Your groups viewable even without a network.",
      ],
    },
    steps: {
      eyebrow: "How it works",
      title: "Three steps, and the group is up and running.",
      items: [
        { title: "Create your account", text: "Your number, a code received by SMS: off you go." },
        { title: "Create or join a group", text: "Tontine, mutual or association: invite your members in seconds." },
        { title: "Contribute and follow everything", text: "Pay with Mobile Money and watch the group's balance move live." },
      ],
      helpPrefix: "Need a hand?",
      helpLink: "Watch the video tutorials",
    },
    cases: {
      eyebrow: "Who is it for?",
      title: "Designed for every collective.",
      items: [
        {
          title: "Tontines",
          text: "Everyone sees who has contributed, and every round comes on time. The pot goes to whoever's turn it is.",
        },
        {
          title: "Mutuals",
          text: "Regular or one-off contributions, followed member by member: no more awkward reminders.",
        },
        {
          title: "Associations",
          text: "Memberships, contributions and expenses: the board manages, the members see where every franc goes.",
        },
      ],
      securityLink: "Why you can count on Yua",
    },
    download: {
      title: "Ready to start your group?",
      text: "Yua is available on iPhone and Android. Create your tontine, mutual or association in a few minutes, and invite your members.",
      questionEyebrow: "A question before you start?",
      questionTitle: "The Yua team answers you.",
      contact: "Contact us",
    },
  },
  security: {
    metaTitle: "Trust: a transparent tontine with Yua",
    metaDescription:
      "Every contribution visible to all, withdrawals under control, simple and protected access: why your tontine or association can count on Yua app.",
    tag: "Trust",
    title: "Everyone sees. Nobody doubts.",
    intro: "With Yua, every franc of the group has a name, a date and a reason, in plain sight of all members.",
    traceEyebrow: "01 · Transparency",
    traceTitle: "Everything shows, nothing gets lost.",
    journalTitle: "A history that stays",
    journalText:
      "Every contribution and every withdrawal stays in the group, under its author's name. Even when a member leaves, their history remains.",
    withdrawalsTitle: "Withdrawals under control",
    withdrawalsText:
      "In a mutual or an association, only the president and the treasurer withdraw. Above the amount you set, the president gives the go-ahead.",
    requestLabel: "Treasurer's request",
    requestStatus: "Awaiting approval",
    approvalLabel: "President's approval",
    approvalStatus: "Approved",
    rightsTitle: "Everyone in their place",
    rightsText:
      "Every member acts according to their role in the group. In a tontine, the pot only goes to the round's beneficiary, when their turn comes.",
    statusesTitle: "Your money, followed live",
    statusesText: "Confirmed or in progress: every payment shows its status in real time, for you and for the whole group.",
    accountEyebrow: "02 · Simplicity",
    accountTitle: "Protected, without the hassle.",
    accountText: "Nothing to remember: your number, a PIN code and, if you like, your fingerprint or your face.",
    pinNote: "Your PIN code stays secret: not even Yua knows it.",
    protections: [
      {
        title: "Sign in by SMS",
        text: "A code arrives on your phone, and you're signed in. No password to forget.",
      },
      {
        title: "A PIN code all your own",
        text: "It opens the app and confirms your withdrawals.",
      },
      {
        title: "Fingerprint or Face ID",
        text: "Open Yua in one gesture. Your fingerprint and your face stay on your phone.",
      },
    ],
    alertEyebrow: "A question?",
    alertTitle: "A team that listens.",
    alertText: "Write to us from the app, on WhatsApp or by email: we'll answer you.",
    contactSupport: "Contact us",
    dataCommitments: "Our commitments on your data",
  },
  tutorials: {
    metaTitle: "Video tutorials: getting the most from Yua app",
    metaDescription:
      "Short videos to make the most of the Yua app and manage your group's money better: tontines, Mobile Money, an association's treasury.",
    tag: "Video tutorials",
    title: "Learn in a few minutes.",
    intro: "Videos to get started and better manage your group's money. You also find them in the app, from the “Tutorials” menu.",
    emptyTitle: "No tutorials yet.",
    emptyPrefix: "Come back soon, or visit the",
    emptyLink: "help center",
    play: "Play the tutorial:",
    openInYouTube: "Open in YouTube",
    details: "Read the details",
    close: "Close",
    replay: "Watch again",
    os: { android: "Android", ios: "iOS" },
  },
  blog: {
    metaTitle: "Yua blog: tontines, mutuals, associations, savings",
    metaDescription:
      "Guides and tips from Yua app to run a successful tontine, manage an association's contributions, start a mutual aid group and save together.",
    keywords: ["Yua blog", "Yua app", "tontine guide", "association tips", "mutual aid group", "group savings", "Mobile Money"],
    tag: "The Yua blog",
    title: "Blog",
    heading: "Tontine, association: the group's money, without the headaches.",
    intro: "Tontines, mutuals, associations, saving together: practical guides to start well, keep the trust and move forward as a group.",
    home: "Home",
    breadcrumb: "Breadcrumb",
    author: "The Yua team",
    updated: "updated on",
    minutes: "min read",
    takeaways: "Key points",
    toc: "In this article",
    faq: "Frequently asked questions",
    related: "Read next",
    ctaTitle: "From reading to doing.",
    ctaText: "Create your tontine, mutual or association on Yua app in a few minutes. It is free to start.",
    homeEyebrow: "The blog",
    homeTitle: "Managing money together, the right way.",
    homeLink: "See all articles",
  },
  help: {
    metaTitle: "Help center: tontine, contribution, withdrawal",
    metaDescription:
      "Answers to common questions about Yua app: account, contributions, withdrawals, tontines, mutuals and associations. Our team also answers on WhatsApp.",
    tag: "Help center",
    title: "How can we help you?",
    intro: "Everything you need to know to manage your tontines, mutuals and associations with Yua.",
    themes: "Topics",
    questions: "questions",
    faqEyebrow: "Frequently asked questions",
    faqTitle: "Quick, concrete answers.",
    searchLabel: "Search a question",
    searchPlaceholder: "Search: contribution, withdrawal, PIN code, tontine…",
    searchEmpty: "No question matches. Try another word, or write to us.",
    categories: faq,
    supportBadge: "A real team",
    supportTitle: "Didn't find your answer?",
    supportText: "Write to us from the app (Menu → Write to us), on WhatsApp or by email: we'll answer you.",
    whatsapp: "Write on WhatsApp",
  },
  about: {
    metaTitle: "About Yua, the app for tontines",
    metaDescription:
      "The mission of Yua app, designed in Côte d'Ivoire: making the money of tontines, mutuals and associations visible to all. Clear. Transparent. Reliable.",
    tag: "Our mission",
    title: "Make the group's money visible to all.",
    intro: "Yua brings together the rigour of a ledger and the simplicity of a messaging app for tontines, mutuals and associations.",
    whyEyebrow: "Why Yua",
    whyTitle: "No more notebooks, screenshots and doubts.",
    whyText1:
      "Our tontines, mutuals and associations have always run on trust: a notebook kept by the treasurer, payment screenshots shared on WhatsApp, accounts redone in meetings.",
    whyText2:
      "Yua keeps that trust and gives it a ledger: every contribution, every withdrawal and every tontine round appears in the group, in real time, like a conversation. Everyone sees, nobody doubts.",
    whyNote: "Every member follows the pot and the due dates from their phone.",
    madeBy: `A product by ${site.publisher}, designed in Côte d'Ivoire for West Africa's savings groups.`,
    valuesEyebrow: "Our pillars",
    valuesTitle: "Clear. Transparent. Reliable.",
    values: [
      {
        title: "Clear",
        text: "A balance, a history, a contribution shown before you pay: everything makes sense at a glance.",
        tag: "No surprises",
      },
      {
        title: "Transparent",
        text: "Every member sees every movement of the group: who, how much, when and why.",
        tag: "Everything shows",
      },
      {
        title: "Reliable",
        text: "Every operation stays in the history, and the pot goes to the right person, at the right time.",
        tag: "Nothing gets lost",
      },
    ],
    contactEyebrow: "Let's talk",
    contactTitle: "Contact.",
    inAppEyebrow: "From the app",
    inAppTitle: "The easiest way: write from Yua.",
    inAppItems: [
      { path: "Menu → Write to us", text: "a question or a complaint, on WhatsApp or through the form, with screenshots." },
      { path: "Menu → Send feedback", text: "an idea or a comment, with screenshots." },
    ],
    colon: ": ",
    inAppNote: "Every message gets an answer from the Yua team.",
    channels: { whatsapp: "WhatsApp", phone: "Phone", email: "Email", website: "Website" },
  },
  legal: {
    tag: "Legal document",
    updated: "Last updated: December 28, 2026",
    toc: "Contents",
  },
  terms: {
    metaTitle: "Terms of use",
    metaDescription: "The rules for using Yua: account, groups, contributions, withdrawals, fees, tontines and liability.",
    title: "Terms of use",
    intro: "The rules governing the use of Yua by the members of tontines, mutuals and associations.",
    sections: terms,
  },
  privacy: {
    metaTitle: "Privacy policy",
    metaDescription: "The data Yua collects, why, how long it is kept, and your rights.",
    title: "Privacy policy",
    intro: "What Yua knows about you, why, who it is shared with, how long it is kept, and how to exercise your rights.",
    sections: privacy,
  },
  legalNotice: {
    metaTitle: "Legal notice",
    metaDescription: `The publisher of Yua, ${site.company.name}, its contact details and the intellectual property rules.`,
    title: "Legal notice",
    intro: "Who publishes and operates Yua, and how to reach us.",
    sections: legalNotice,
  },
};
