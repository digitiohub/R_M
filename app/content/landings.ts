import type { FaqEntry } from "./site";

type Item = { title: string; text: string };
export type Landing = {
  slug: string;
  /** Short name for links and breadcrumbs. */
  name: string;
  /** Title tag, without the "| RetentionMax" suffix. */
  title: string;
  description: string;
  h1: string;
  lede: string;
  intro: { h2: string; text: string[] };
  journeys: { h2: string; items: Item[] };
  scope: { h2: string; items: Item[] };
  faq: FaqEntry[];
};

/** One page per entry, served by app/[slug]/page.tsx and listed in the sitemap. */
export const landings: Landing[] = [
  {
    slug: "whatsapp-marketing-for-d2c",
    name: "WhatsApp marketing",
    title: "WhatsApp Marketing Agency for D2C Brands",
    description: "WhatsApp marketing for D2C brands: abandoned cart, order updates, replenishment and win-back journeys that drive repeat orders. Book a free audit.",
    h1: "WhatsApp marketing agency for D2C brands",
    lede: "We build permission-led WhatsApp journeys that recover carts, keep customers informed and bring them back for the next order.",
    intro: {
      h2: "WhatsApp marketing for ecommerce, built around the customer journey",
      text: [
        "Most Indian shoppers already talk to friends, family and shops on WhatsApp. That makes it a strong retention channel, and an easy one to spoil: one broadcast too many and the customer blocks you.",
        "As a WhatsApp marketing agency in India working with D2C brands, we start from the journey instead of the broadcast list. Each message has a trigger, a purpose and a stopping rule, and it is coordinated with email, SMS and push so nobody hears the same thing twice.",
      ],
    },
    journeys: {
      h2: "WhatsApp journeys we build",
      items: [
        { title: "Abandoned cart recovery", text: "A short, timed sequence that answers the question that stopped the order, such as delivery date, size or payment, before any discount is offered." },
        { title: "Order and delivery updates", text: "Confirmation, dispatch and delivery messages that cut support queries and open the conversation for what comes next." },
        { title: "Post-purchase education", text: "How to use it, care for it or get the most from it, so the first product earns the second order." },
        { title: "Replenishment reminders", text: "Timed to how long the product actually lasts for that customer, with a quick way to reorder." },
        { title: "Win-back", text: "A different conversation for customers who have gone quiet, based on what they bought and how long ago." },
        { title: "Loyalty and VIP", text: "Early access, points balances and thank-you notes for the customers who deserve to feel known." },
      ],
    },
    scope: {
      h2: "What you get",
      items: [
        { title: "Conversation map", text: "Every trigger, branch and hand-off to support, on one page." },
        { title: "Template strategy", text: "Message templates written, categorised and submitted for approval." },
        { title: "WhatsApp automation for Shopify and other stores", text: "Journeys connected to your store and messaging platform, tested before they go live." },
        { title: "Frequency rules", text: "Caps, quiet hours and opt-outs that protect your number’s quality rating." },
      ],
    },
    faq: [
      { question: "Do customers have to opt in to WhatsApp marketing?", answer: "Yes. WhatsApp requires businesses to have the customer’s permission before sending marketing messages. We design the opt-in points at checkout, on site and after purchase, and an easy way to opt out." },
      { question: "Which WhatsApp platforms do you work with?", answer: "Our team works with tools including Interakt, Bik, Bitespeed, Business On Bots and Kwik Engage. We can also review the platform you already have before you consider switching." },
      { question: "How is WhatsApp marketing performance measured?", answer: "We look at orders and repeat purchases that come from each journey, alongside response rate, conversion rate and opt-outs. Reads alone do not tell you whether a journey is working." },
      { question: "How much does a WhatsApp marketing agency cost?", answer: "It depends on order volume, the number of journeys and whether you need strategy, build or ongoing management. The free retention audit gives us enough context to recommend a scope. Message charges from WhatsApp and your platform are separate." },
    ],
  },
  {
    slug: "email-marketing-for-d2c",
    name: "Email marketing",
    title: "Email Marketing Agency for D2C Brands",
    description: "Lifecycle email marketing for D2C brands: welcome, post-purchase, replenishment and win-back flows that grow repeat revenue. Free retention audit.",
    h1: "Email marketing agency for D2C brands",
    lede: "We design lifecycle email flows that welcome, educate, convert and win customers back, based on what each person actually does.",
    intro: {
      h2: "Email marketing for D2C brands that goes beyond the newsletter",
      text: [
        "Email is the channel you own. There is no auction and no algorithm between you and the customer, yet many brands use it only for sale announcements.",
        "We treat email as a system. Automated flows handle the moments that repeat for every customer, campaigns handle the calendar, and segments decide who should hear what. The goal is a better repeat purchase rate, not a bigger send count.",
      ],
    },
    journeys: {
      h2: "Email flows we build",
      items: [
        { title: "Welcome series", text: "Introduces the brand, answers early doubts and gives new subscribers a reason to place the first order." },
        { title: "Browse and cart recovery", text: "Brings interested shoppers back with useful detail about what they looked at." },
        { title: "Post-purchase", text: "Sets expectations, teaches product use and asks for the review at the right time." },
        { title: "Replenishment", text: "Reminders based on how quickly the product runs out." },
        { title: "Cross-sell", text: "The next sensible product, chosen from purchase history." },
        { title: "Win-back", text: "Re-engages lapsing customers and removes people who no longer want to hear from you, which protects deliverability." },
      ],
    },
    scope: {
      h2: "What you get",
      items: [
        { title: "Lifecycle strategy", text: "Which flows to build first, and why, based on your own data." },
        { title: "Flow architecture", text: "Triggers, delays, branches and exit rules, documented so your team can maintain them." },
        { title: "Campaign calendar", text: "A monthly plan that balances offers with content people want to read." },
        { title: "Design and testing", text: "Templates that work on mobile, and a regular testing rhythm for subject lines, timing and offers." },
      ],
    },
    faq: [
      { question: "Do you offer email marketing for Shopify stores in India?", answer: "Yes. We connect Shopify order and customer data to your email platform so flows react to real purchases, and segments stay up to date." },
      { question: "Which email platforms do you work with?", answer: "Our team works with tools including Klaviyo, Omnisend, Brevo, MoEngage, WebEngage and CleverTap. If you already use one, we normally start there." },
      { question: "Is email still worth it when customers use WhatsApp?", answer: "Yes. Email carries longer stories, costs little per send and does not depend on one messaging app. The two work best together: WhatsApp for timely conversations, email for depth." },
      { question: "Which email flow should a D2C brand build first?", answer: "Usually welcome, abandoned cart and post-purchase, because they reach customers at the moments of highest intent. The audit confirms the order for your brand." },
    ],
  },
  {
    slug: "sms-marketing-for-d2c",
    name: "SMS marketing",
    title: "SMS Marketing for D2C Brands in India",
    description: "SMS marketing for D2C brands in India: timely cart, delivery, replenishment and offer messages that convert without wearing customers out.",
    h1: "SMS marketing for D2C brands in India",
    lede: "Short, well-timed texts for the moments that are truly urgent, coordinated with your WhatsApp and email programs.",
    intro: {
      h2: "SMS marketing that earns its place",
      text: [
        "SMS reaches every phone, with no app and no data connection. That reach is its strength and the reason to use it carefully.",
        "We decide which moments deserve a text and which belong on another channel. The result is fewer, better messages, and customers who still read them.",
      ],
    },
    journeys: {
      h2: "Where SMS works best",
      items: [
        { title: "Cart and checkout reminders", text: "A single nudge for high-intent shoppers who have not responded elsewhere." },
        { title: "Order and delivery alerts", text: "Reliable updates for customers who are not on WhatsApp." },
        { title: "Replenishment windows", text: "A quick reminder when the product is about to run out." },
        { title: "Time-limited offers", text: "Sale openings and last-day reminders, where timing decides the outcome." },
      ],
    },
    scope: {
      h2: "What you get",
      items: [
        { title: "Moment selection", text: "A clear list of when to text and when not to." },
        { title: "DLT-ready templates", text: "Messages written to fit India’s sender ID and template registration rules." },
        { title: "Send governance", text: "Frequency caps, timing rules and opt-out handling." },
        { title: "Test roadmap", text: "Experiments on timing, wording and audience, read against conversion lift." },
      ],
    },
    faq: [
      { question: "What is DLT registration for SMS in India?", answer: "Indian telecom rules require businesses to register their sender IDs and message templates on an operator’s DLT platform before sending commercial SMS. We write templates with those rules in mind and help you prepare the submission." },
      { question: "Should we use SMS or WhatsApp?", answer: "Use WhatsApp for conversations and rich content, and SMS as a short, urgent fallback. Running them from one plan prevents duplicate messages." },
      { question: "How often should a brand send SMS?", answer: "Only as often as you have something timely to say. We set a cap per customer and watch opt-outs to keep it healthy." },
    ],
  },
  {
    slug: "web-push-for-d2c",
    name: "Web push",
    title: "Web Push Notification Marketing for D2C",
    description: "Web push notification marketing for D2C brands: price drop, back-in-stock and browse reminders that bring known visitors back to your store.",
    h1: "Web push notification marketing for D2C brands",
    lede: "Contextual browser notifications that bring interested visitors back, without asking for an email address or phone number.",
    intro: {
      h2: "Web push notification marketing as a re-engagement layer",
      text: [
        "Web push lets you reach visitors who allowed notifications but never shared their contact details. It is light, quick and free of per-message fees on many platforms.",
        "It also gets switched off quickly when it is noisy. We ask for permission at a sensible moment, limit volume and hold back a push when the customer has just heard from you elsewhere.",
      ],
    },
    journeys: {
      h2: "Push notifications we set up",
      items: [
        { title: "Browse and cart reminders", text: "A nudge about the product the visitor viewed or left behind." },
        { title: "Price drop alerts", text: "Sent only to people who looked at that product." },
        { title: "Back in stock", text: "Useful news for shoppers who missed out the first time." },
        { title: "New content and launches", text: "For engaged visitors, at a frequency they will tolerate." },
      ],
    },
    scope: {
      h2: "What you get",
      items: [
        { title: "Permission journey", text: "When and how to ask, so more of the right visitors say yes." },
        { title: "Trigger library", text: "A documented set of events, conditions and messages." },
        { title: "Channel suppression", text: "Rules that stop push from repeating a recent WhatsApp message or email." },
        { title: "Performance testing", text: "Measured on return visits and recovered revenue as well as clicks." },
      ],
    },
    faq: [
      { question: "Does web push work on iPhones?", answer: "Yes, with a limit. On iOS 16.4 and later, notifications work only after the visitor adds your site to their home screen. Android and desktop browsers need just the permission prompt." },
      { question: "When should a website ask for push permission?", answer: "After the visitor has shown interest, for example on a second product view or when an item is out of stock. Asking on page load usually gets a refusal, and browsers make that hard to reverse." },
      { question: "Is web push enough on its own?", answer: "No. It works best alongside email and WhatsApp, as a light reminder for people who are not yet on your list." },
    ],
  },
  {
    slug: "loyalty-referral-programs",
    name: "Loyalty and referral programs",
    title: "Loyalty and Referral Programs for D2C Brands",
    description: "Design and run loyalty, rewards and referral programs that bring D2C customers back to buy again. See how RetentionMax builds them.",
    h1: "Loyalty and referral programs for D2C brands",
    lede: "Rewards that make the next purchase feel worth it, and referral incentives that turn happy customers into your best channel.",
    intro: {
      h2: "A loyalty program for D2C brands should change behavior",
      text: [
        "A points widget in the corner of the store is not a loyalty program. It works when customers know what they have, what they can get and why it is worth coming back for.",
        "We design the economics first, so rewards pay for themselves, and then connect the program to email and WhatsApp so it reaches customers where they are.",
      ],
    },
    journeys: {
      h2: "What we design and run",
      items: [
        { title: "Points and rewards", text: "Earning and spending rules that are simple to explain and safe for your margin." },
        { title: "Tiers and VIP perks", text: "Recognition for your best customers, such as early access or members-only products." },
        { title: "Referral program", text: "A give-and-get offer, asked for at the moment customers are happiest." },
        { title: "Reward reminders", text: "Balance, expiry and tier messages on email and WhatsApp, which keep the program in mind." },
      ],
    },
    scope: {
      h2: "What you get",
      items: [
        { title: "Program design", text: "Structure, names, rules and the customer-facing explanation." },
        { title: "Margin model", text: "What each reward costs, and the repeat rate needed to cover it." },
        { title: "Platform setup", text: "Help choosing and configuring the loyalty tool for your store." },
        { title: "Launch and reporting", text: "Launch messages, then regular reporting on redemption and repeat purchases." },
      ],
    },
    faq: [
      { question: "When should a D2C brand start a loyalty program?", answer: "When you have a product people would naturally buy again, and enough repeat customers to learn from. If few customers return at all, fix the post-purchase journey first." },
      { question: "Do loyalty programs hurt margin?", answer: "They can if rewards go to people who would have bought anyway. Modelling the cost and rewarding behavior you want more of, such as a faster second order, keeps that in check." },
      { question: "How does a referral program work for an online store?", answer: "An existing customer shares a link or code, their friend gets an incentive to try the brand, and the customer is rewarded once the friend’s order is complete. The timing of the request matters as much as the reward." },
    ],
  },
];
