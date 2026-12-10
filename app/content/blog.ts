export type Post = {
  slug: string;
  /** Title tag, without the "| RetentionMax" suffix. */
  metaTitle: string;
  title: string;
  description: string;
  date: string;
  intro: string[];
  sections: { h2: string; text: string[]; list?: string[] }[];
  related: { href: string; label: string }[];
};

/** Newest first. */
export const posts: Post[] = [
  {
    slug: "lifecycle-marketing-for-ecommerce",
    metaTitle: "Lifecycle Marketing for Ecommerce: Full Map",
    title: "Lifecycle marketing for ecommerce: the full journey map",
    description: "Lifecycle marketing for ecommerce explained stage by stage: what to send, which channel to use, what to measure and what to build first.",
    date: "2026-12-10",
    intro: [
      "Lifecycle marketing for ecommerce means sending each customer the message that fits where they are with your brand. A new subscriber, a first-time buyer and a customer who went quiet in March should not receive the same email.",
      "Most brands know this and still send one campaign to everybody, because nobody has drawn the map. Here is one you can copy: six stages, each with a job, a trigger and a number to watch.",
    ],
    sections: [
      { h2: "Stage 1: subscriber, not yet a customer", text: ["The job is the first order. The trigger is a sign-up, a browse or an abandoned cart."], list: ["Send: a welcome series that explains what you do and answers early doubts, then browse and cart reminders.", "Channel: email for the story, WhatsApp for the cart if you have consent, web push for anonymous visitors.", "Watch: the share of new subscribers who order within 30 days."] },
      { h2: "Stage 2: first order, waiting for delivery", text: ["The customer has paid and is slightly worried. The job is confidence. Every missing update becomes a support ticket, or in India a refused cash-on-delivery parcel."], list: ["Send: confirmation, dispatch, delivery day and delay messages.", "Channel: WhatsApp first, SMS as a fallback.", "Watch: delivery queries per 100 orders, and orders returned to origin."] },
      { h2: "Stage 3: product in hand", text: ["This is the most neglected stage and the one that decides the second order. The job is to get the customer using the product well."], list: ["Send: how to use it, what to expect and when, then a review request once they have had time to form an opinion.", "Channel: email for guides, WhatsApp for questions.", "Watch: review rate and second orders within 60 days."] },
      { h2: "Stage 4: ready for the second order", text: ["The job is relevance. Find the usual gap between the first and second order for each product, and speak shortly before it ends."], list: ["Send: a replenishment reminder for things that run out, or the next sensible product for things that do not.", "Channel: WhatsApp for the reminder, email for the recommendation.", "Watch: repeat purchase rate by first product bought."] },
      { h2: "Stage 5: loyal customer", text: ["The job is recognition. These customers do not need a discount to buy, so giving them one is often a waste. Give them something better."], list: ["Send: early access, member rewards, referral invitations and an occasional thank you.", "Channel: whichever one they answer.", "Watch: the share of revenue from customers with three or more orders, and referrals."] },
      { h2: "Stage 6: slipping away", text: ["The job is to ask early. A customer who is late by their own pattern is easier to bring back than one who left a year ago."], list: ["Send: a useful reminder, an honest question, then one offer if the numbers allow it.", "Channel: start with email and use WhatsApp for valuable customers.", "Watch: reactivated customers who go on to order again."] },
      { h2: "Rules that hold the map together", text: ["Without these, good journeys collide."], list: ["One message wins. If two journeys want the same customer today, the one closest to a purchase goes first.", "Buying ends the flow. Nobody should get a cart reminder after ordering.", "Cap the total. Set a weekly limit per customer across all channels.", "Service before sales. Pause marketing for anyone with an open complaint."] },
      { h2: "What to build first", text: ["Do not build six stages at once. Start with abandoned cart, delivery updates and post-purchase education. Add replenishment or cross-sell next, then win-back, then loyalty. Give each a month of real data before you judge it."] },
    ],
    related: [
      { href: "/services", label: "Retention marketing services" },
      { href: "/blog/email-vs-whatsapp-vs-sms", label: "Email vs WhatsApp vs SMS: which channel for which stage" },
      { href: "https://thecltvguy.retentionmax.in/blog/rfm-analysis-ecommerce", label: "RFM analysis for ecommerce, by The CLTV Guy" },
    ],
  },
  {
    slug: "loyalty-program-ideas-d2c-india",
    metaTitle: "Loyalty Program Ideas for D2C Brands",
    title: "Loyalty program ideas for D2C brands in India",
    description: "Nine loyalty program ideas for D2C brands in India, with when each one works, what it costs you and how to check it is paying for itself.",
    date: "2026-12-10",
    intro: [
      "A loyalty program for D2C brands has one job: make customers buy again sooner, or more often, than they would have done without it. If it only rewards people who were coming back anyway, it is a discount with extra steps.",
      "Here are nine ideas, with when each one fits.",
    ],
    sections: [
      { h2: "1. Cashback credit toward the next order", text: ["Give store credit after delivery, with an expiry date near the usual reorder time. It is the easiest idea to explain. It suits products people finish and replace, and crediting after delivery means refused parcels earn nothing."] },
      { h2: "2. A second-order reward", text: ["Instead of points forever, put one good reward on the second order, because that is where most customers are lost. It suits young brands with many one-time buyers."] },
      { h2: "3. Points with a simple exchange rate", text: ["One point per rupee and 100 points for ₹10 off is clear. “Up to 5X bonus coins on select days” is not. Points suit brands with a wide range and frequent orders. If customers cannot guess what their balance is worth, they will ignore it."] },
      { h2: "4. Tiers with perks instead of discounts", text: ["Offer early access, free shipping or a birthday gift at each level. Status costs less than a price cut. Tiers suit fashion, beauty and other categories people like to talk about."] },
      { h2: "5. A prepaid reward", text: ["Cash on delivery adds cost and risk for Indian brands. Extra credit for paying online rewards something that saves you money straight away."] },
      { h2: "6. Subscribe and save, with easy pausing", text: ["For coffee, pet food or supplements, a small saving for a regular delivery can be the whole program. Make it easy to skip or pause. People who feel trapped cancel."] },
      { h2: "7. A paid membership", text: ["Customers pay a yearly fee for free shipping or member prices. It works only if you have enough repeat orders for the fee to be an obvious bargain. Test it with your best customers first."] },
      { h2: "8. Referral rewards for both people", text: ["Reward the friend immediately and the customer once the friend’s order is delivered. Ask right after a good review or a second order, not on the thank-you page of the first."] },
      { h2: "9. Rewards for useful actions", text: ["Give credit for a photo review, a skin-type quiz or a birthday. You get content and first-party data, and the customer gets a reason to return."] },
      { h2: "Do the margin check first", text: ["Before choosing, work through a simple example. Say an order brings ₹1,000 and ₹400 of contribution. A ₹100 reward leaves ₹300. If 20 of 100 customers would have reordered anyway, you earn ₹8,000 without the program. With it, at ₹300 each, you need 27 reorders just to do slightly better. If the reward will not move 20 to 27, make it smaller or pick another idea."] },
      { h2: "Tell people, then measure", text: ["Programs often fail quietly because customers forget they exist. Send the balance on WhatsApp after delivery, and remind them before it expires. Then compare members with similar non-members or, better, hold back a small random group. Watch repeat rate, time between orders and the share of rewards redeemed."] },
    ],
    related: [
      { href: "/loyalty-referral-programs", label: "Loyalty and referral programs for D2C brands" },
      { href: "/blog/customer-win-back-campaigns-d2c", label: "Win-back campaigns for D2C: timing, offers and examples" },
      { href: "https://thecltvguy.retentionmax.in/cltv-calculator", label: "Free CLTV calculator, by The CLTV Guy" },
    ],
  },
  {
    slug: "email-vs-whatsapp-vs-sms",
    metaTitle: "Email vs WhatsApp vs SMS for D2C Retention",
    title: "Email vs WhatsApp vs SMS: which retention channel for which stage",
    description: "Email, WhatsApp or SMS? A stage-by-stage guide to choosing the right channel in retention marketing for D2C brands, with rules for combining them.",
    date: "2026-12-10",
    intro: [
      "“Which channel works best?” is the wrong question in retention marketing for D2C brands. Email, WhatsApp and SMS do different jobs. The useful question is which one suits this message, for this customer, today.",
    ],
    sections: [
      { h2: "What each channel is good at", text: ["A short summary before the stages:"], list: ["Email: room for detail and design, low cost per message, easy to ignore. Best for explaining.", "WhatsApp: personal, quick and two-way. It needs consent and is billed per message. Best for conversations and timely reminders.", "SMS: reaches any phone without data. It is short, and in India it needs registered templates. Best for urgent alerts and as a fallback."] },
      { h2: "Before the first order", text: ["Lead with email. A new subscriber needs to learn who you are, and that takes more than two lines. For an abandoned cart, move to WhatsApp if you have consent, because a quick question about size or delivery is often all that stands in the way. Skip SMS here unless the cart is large."] },
      { h2: "Between order and delivery", text: ["Lead with WhatsApp. People want one answer, “where is my order?”, and may want to reply. Send an SMS when the WhatsApp message is not delivered. Email the invoice, so it can be found later."] },
      { h2: "After delivery", text: ["Lead with email for guides and care instructions, and use WhatsApp to check in. “Did it fit?” is a good WhatsApp message. A 600-word care guide is not."] },
      { h2: "Time for the next order", text: ["Lead with WhatsApp for replenishment, with a button to reorder. Use email when the customer needs to choose, such as a new collection or a cross-sell. Keep SMS for the last day of an offer."] },
      { h2: "Loyal customers", text: ["Use the channel they answer. Someone who replies on WhatsApp should hear about early access there. Never use SMS for a thank you."] },
      { h2: "Customers who have gone quiet", text: ["Begin with email, which is cheap and unobtrusive. If a valuable customer does not respond, send one personal WhatsApp message. If that fails too, stop. Messages to people who have tuned out damage your sender reputation for everybody else."] },
      { h2: "Combine them without annoying people", text: ["Four rules cover most situations:"], list: ["Choose one lead channel per message, and one fallback.", "Wait before falling back: hours for a delivery alert, a day or more for marketing.", "Count messages per customer, not per channel.", "Let each person choose. A preference link costs you a few contacts and keeps the rest."] },
      { h2: "Compare channels fairly", text: ["Do not compare a WhatsApp read rate with an email open rate. Both are unreliable, and neither is a sale. Compare the profit from each message after its cost, against a group that received nothing. Last-click reports usually credit whichever channel spoke last."] },
    ],
    related: [
      { href: "/whatsapp-marketing-for-d2c", label: "WhatsApp marketing agency for D2C brands" },
      { href: "/email-marketing-for-d2c", label: "Email marketing agency for D2C brands" },
      { href: "/sms-marketing-for-d2c", label: "SMS marketing for D2C brands in India" },
    ],
  },
  {
    slug: "abandoned-cart-whatsapp-recovery",
    metaTitle: "Abandoned Cart WhatsApp Recovery Flows",
    title: "Abandoned cart recovery on WhatsApp: flows that work",
    description: "How to build an abandoned cart WhatsApp recovery flow for a D2C store: timing, message examples, discount rules, consent and what to measure.",
    date: "2026-12-10",
    intro: [
      "Someone picked a product, opened the checkout and left. Most stores answer with the same message for everybody: “You left something behind, here is 10% off.” It recovers some orders. It also teaches customers to abandon the next cart and wait for the coupon.",
      "A better abandoned cart WhatsApp recovery flow starts with why people leave. Here is how to build one.",
    ],
    sections: [
      {
        h2: "Why customers abandon carts",
        text: ["A cart is abandoned for a reason, and a discount fixes only one of them. Before you write any message, read your support chats and check where in the checkout people drop off. The usual causes are:"],
        list: [
          "They were interrupted and meant to come back.",
          "They were unsure about size, shade, fit or ingredients.",
          "Delivery cost or delivery date appeared late.",
          "Their payment method failed or was missing.",
          "They were comparing prices and were never ready to buy.",
        ],
      },
      {
        h2: "Get consent before you message",
        text: [
          "WhatsApp only allows marketing messages to people who agreed to receive them. Collect that permission clearly, for example with a tick box beside the phone number at checkout that says what they will receive.",
          "It is also good business. Customers who did not expect your message are the ones who block you, and blocks lower the quality rating of your number.",
        ],
      },
      {
        h2: "A three-message flow to start with",
        text: ["Three messages are enough for most stores. Treat these timings as a starting point and test them against your own data. Stop the flow as soon as the customer orders, replies or opts out."],
        list: [
          "Message 1, after 30 to 60 minutes: help. Remind them what is in the cart and ask if they have a question. No discount.",
          "Message 2, after about 24 hours: reassure. Share the answer to the most common doubt, such as a size guide, return policy, review or delivery date.",
          "Message 3, after 48 to 72 hours: decide. A last reminder, with an incentive only if this customer needs one.",
        ],
      },
      {
        h2: "Message examples",
        text: ["Keep each one short, specific and easy to answer. A person should be ready to pick up the reply."],
        list: [
          "Message 1: “Hi Priya, your Everyday Runner in size 6 is still in your cart. Any question about fit or delivery? Just reply here.” [Complete my order]",
          "Message 2: “Not sure about the size? Most customers pick their usual size, and exchanges are easy. Here is the size guide.” [See size guide] [Complete my order]",
          "Message 3: “We are holding your cart until tonight. Want us to keep it?” [Yes, take me there] [No thanks]",
        ],
      },
      {
        h2: "When to offer a discount",
        text: [
          "Make the discount the exception. First-time visitors with a large cart may need one. Returning customers usually do not, and people who abandoned a cart last month to collect a coupon should not get another.",
          "Free delivery or a small gift is often enough, and it does less damage to the price customers expect to pay.",
        ],
      },
      {
        h2: "Stop the channels from talking over each other",
        text: ["If email, SMS and push run their own cart reminders, one customer can receive four messages in an hour. Put every cart reminder in a single journey. Let WhatsApp lead when you have consent, use email for those who did not reply, and keep SMS for the rest."],
      },
      {
        h2: "What to measure",
        text: ["Read rate feels good but does not pay. Track these each month:"],
        list: [
          "Recovered orders and revenue, after discount cost.",
          "The difference against a small group that receives no reminders. Some of those customers would have come back anyway.",
          "Replies, and what people ask. Fix the answers on the product page.",
          "Opt-outs and blocks for each message.",
        ],
      },
    ],
    related: [
      { href: "/whatsapp-marketing-for-d2c", label: "WhatsApp marketing agency for D2C brands" },
      { href: "/blog/customer-win-back-campaigns-d2c", label: "Win-back campaigns for D2C: timing, offers and examples" },
    ],
  },
  {
    slug: "customer-win-back-campaigns-d2c",
    metaTitle: "Customer Win-Back Campaigns for D2C Brands",
    title: "Win-back campaigns for D2C: timing, offers and examples",
    description: "How to plan customer win-back campaigns for a D2C brand: when a customer has lapsed, which offer to use, example messages and how to measure it.",
    date: "2026-12-10",
    intro: [
      "A lapsed customer has already trusted you once. They know the product, and you know what they bought. That makes customer win-back campaigns one of the more sensible places to look for growth.",
      "Yet many brands send one “We miss you” message at 90 days, whatever the product. The timing is the first thing to fix.",
    ],
    sections: [
      {
        h2: "Work out when a customer has really lapsed",
        text: [
          "Ninety days means nothing on its own. A customer who buys coffee every three weeks has lapsed long before that. A customer who bought a suitcase has not.",
          "Use your order history. For customers who ordered at least twice, list the number of days between one order and the next, then find the point by which most of them had returned. A customer who passes that point is late. At about twice that gap, treat them as lapsed. Do this for each product category, because the gaps differ.",
        ],
      },
      {
        h2: "Split lapsed customers before you write to them",
        text: ["Not everyone deserves the same effort. Four groups are enough to begin:"],
        list: [
          "One-time buyers: they never formed a habit. Remind them what the product does, and recommend the natural second purchase.",
          "Loyal customers who stopped: your most valuable group. Something changed, so ask them.",
          "Discount-only buyers: a full-price message will not work, and a discount may not be worth it. Keep the effort low.",
          "Customers with a bad experience: a late delivery, return or complaint. Apologise and fix it before selling anything.",
        ],
      },
      {
        h2: "A simple win-back sequence",
        text: ["Spread the messages over two to four weeks, and end the sequence the moment someone buys."],
        list: [
          "Useful reminder: what is new, or how to get more from what they bought. No offer.",
          "A question: “Was something not right?” Short, personal and answered by a person.",
          "An offer: matched to the group, with a clear end date.",
          "A goodbye: ask if they want to stay on the list. Then respect the answer.",
        ],
      },
      {
        h2: "Choose an offer that protects margin",
        text: ["Start with the smallest reason to return and go up only if you need to."],
        list: [
          "News: a new flavor, size or restock that matches their last order.",
          "Service: a free consultation, a size exchange or early access.",
          "Added value: a sample, gift or free delivery.",
          "Discount: last, and only for customers whose expected next orders cover it.",
        ],
      },
      {
        h2: "Example messages",
        text: ["Adapt the wording to your brand."],
        list: [
          "Reminder (email): “Your last bag of Monsoon Roast was in June. The new harvest is in, and it is a little sweeter this year.”",
          "Question (WhatsApp): “Hi Arjun, you used to order every month and we noticed you stopped. Did we get something wrong? Reply here and a real person will read it.”",
          "Goodbye (email): “Should we stop writing? Tap once to stay. If we do not hear from you, we will take you off the list.”",
        ],
      },
      {
        h2: "Measure what the campaign added",
        text: [
          "Some lapsed customers come back without any message. Hold out a small random group and compare. The difference is what the campaign earned.",
          "Then watch what happens next. A customer who returns once for a coupon and leaves again was not won back. Check how many place another order at full price.",
        ],
      },
      {
        h2: "The cheaper option: stop the lapse",
        text: ["If the same group keeps lapsing, the answer is earlier in the journey. A stronger post-purchase flow and a well-timed replenishment reminder usually cost less than winning someone back."],
      },
    ],
    related: [
      { href: "/email-marketing-for-d2c", label: "Email marketing agency for D2C brands" },
      { href: "/loyalty-referral-programs", label: "Loyalty and referral programs for D2C brands" },
      { href: "/blog/abandoned-cart-whatsapp-recovery", label: "Abandoned cart recovery on WhatsApp: flows that work" },
    ],
  },
];
