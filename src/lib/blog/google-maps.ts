import type { Article } from "./types";

// Google facts checked Jan 2, 2027 against Business Profile Help:
// answer/7091 (local ranking), 3038177 (guidelines), 7249669 (categories), 2721884 (sources).
export const googleMapsArticle: Article = {
  category: "Local SEO",
  date: "Jan 2, 2027",
  readTime: "4 min",
  title: "Why Your Shop Doesn’t Show Up on Google Maps:",
  titleAccent: "Six Things to Check",
  excerpt:
    "You do good work, but the map shows a competitor. Here are six things to check on your Google Business Profile and your website, in plain English.",
  intro: [
    "You do good work. Your customers say so. But when someone two miles away searches “AC repair near me,” your shop isn’t in the map results, and a competitor’s is.",
    "Google is clear that [you can’t pay for a better spot](https://support.google.com/business/answer/7091) in local results. What you can do is make it easy for Google to understand who you are, what you do and where you work. Here are six basics to check. None of them takes a tech degree to fix.",
  ],
  sections: [
    {
      heading: "1. Your profile isn’t verified",
      blocks: [
        { kind: "p", text: "Until you verify your Google Business Profile, Google doesn’t know that you’re the one who runs the business. Google says verified businesses are more likely to show up in search results." },
        { kind: "check", text: "Log in at business.google.com. If you see a “Verify” prompt or a warning, finish that first. Everything else on this list matters less until it’s done." },
      ],
    },
    {
      heading: "2. Your category is too vague, or you picked too many",
      blocks: [
        { kind: "p", text: "Google says [the categories you pick affect your local ranking](https://support.google.com/business/answer/7249669). “Contractor” is vague. “HVAC contractor” or “Electrician” tells Google what kind of searches you belong in." },
        { kind: "p", text: "Google’s guidelines also say to use the fewest categories it takes to describe your core business. Piling on ten loosely related ones doesn’t widen your net. It muddies it." },
        { kind: "check", text: "Is your primary category the main thing you want the phone to ring for? Are your other categories things you actually do every week?" },
      ],
    },
    {
      heading: "3. Your address or service area is set up wrong",
      blocks: [
        { kind: "p", text: "If you go to your customers and they don’t come to you, you’re a service-area business. Google wants your service area set to the places you really cover, and your street address hidden." },
        { kind: "p", text: "Two common mistakes: a home address showing publicly when it shouldn’t, or a service area left blank or stretched across half the state." },
        { kind: "check", text: "Does your profile match how you really work? Storefront, service area, or both?" },
      ],
    },
    {
      heading: "4. Your name, address and phone don’t match everywhere",
      blocks: [
        { kind: "p", text: "Google [pulls business details from more than your profile](https://support.google.com/business/answer/2721884), including your website and data it licenses from other companies. If one place has your old phone number and another has an address you left three years ago, that’s a mixed signal for Google and a dead end for a customer." },
        { kind: "p", text: "Your business name also needs to be your real one, the name on your truck and your invoices. Stuffing keywords into it (“Smith HVAC Best AC Repair Norfolk”) breaks [Google’s guidelines](https://support.google.com/business/answer/3038177) and can get a profile suspended." },
        { kind: "check", text: "Search your business name plus your old phone number. Anything that comes up with stale info is worth fixing or claiming." },
      ],
    },
    {
      heading: "5. You don’t have many reviews, or you never answer them",
      blocks: [
        { kind: "p", text: "Google says more reviews and positive ratings can help your local ranking. Replying to them shows customers that someone is home." },
        { kind: "p", text: "You can’t buy reviews, and you can’t offer anything in exchange for them. You can ask. Send a short text with the link right after the job, while the work is fresh." },
        { kind: "check", text: "When was your last review? When was the last time you replied to one?" },
      ],
    },
    {
      heading: "6. Your website doesn’t back up your profile",
      blocks: [
        { kind: "p", text: "Your Business Profile and your website should tell the same story. If your profile says you serve Virginia Beach and Chesapeake but your website never mentions either city, Google has less to go on." },
        { kind: "p", text: "The basics: your name, location and phone in the footer of every page, a phone number people can tap, a clear page for each main service, and the cities you serve written out in plain words. Link your website from your profile, and make sure it loads fast on a phone." },
        { kind: "check", text: "Pull up your site on your phone. Can a stranger tell what you do, where you do it and how to call you, in five seconds?" },
      ],
    },
    {
      heading: "The one thing you can’t change",
      blocks: [
        { kind: "p", text: "Distance. Google also weighs how far you are from the person searching, and no setting changes that. That’s why these six matter so much: they’re the parts you control." },
      ],
    },
  ],
  cta: {
    heading: "Want a second set of eyes?",
    text: "We’re a small, veteran-owned team in Norfolk. We’ll look at your Google Business Profile, your listings and your website, and tell you in plain English what’s costing you calls. No packages you don’t need.",
    primary: { label: "Get a Free Audit", href: "/audit" },
  },
};
