import type { Article } from "./types";

// Product facts match /nexus-field (checked Jan 2, 2027). Customer texts and website chat
// are left out on purpose until Chris confirms they work in the app.
export const whiteboardArticle: Article = {
  category: "Field Service Tech",
  date: "Jan 2, 2027",
  readTime: "5 min",
  title: "What Running Dispatch Off a Whiteboard",
  titleAccent: "Costs a Shop",
  excerpt:
    "The whiteboard is free. The missed updates, second trips and “where’s my tech?” calls aren’t. Here’s where the cost hides, and how to find it in your own shop.",
  intro: [
    "The whiteboard works. It’s cheap, everyone can see it, and nobody needs a password. Plenty of good shops run on one for years.",
    "The board itself costs next to nothing. What costs money is everything the board can’t do once the trucks leave the yard. It’s easy to miss, because none of it shows up as a line on an invoice. It shows up as a slow day, a callback, or a customer who doesn’t call twice.",
    "Here’s where it hides.",
  ],
  sections: [
    {
      heading: "1. The board only updates when someone walks past it",
      blocks: [
        { kind: "p", text: "At 7 AM the board is right. By 10 AM a no-heat call came in, a tech finished early and a job got pushed. Whoever took those calls knows. The board might not, and the techs in the field definitely don’t." },
        { kind: "p", text: "So the office calls the tech. The tech calls back from a driveway. Somebody writes it on a sticky note that ends up under a coffee cup. Every change means a phone call, and every phone call is a chance for the change to get lost." },
        { kind: "check", text: "Tomorrow, count how many calls and texts go between the office and the trucks just to move the schedule around." },
      ],
    },
    {
      heading: "2. “Where’s my tech?” calls tie up the phone",
      blocks: [
        { kind: "p", text: "When customers don’t know when you’re coming, they call. Your office stops what it’s doing, calls the tech, waits, and calls the customer back. Meanwhile the line is busy for the next person trying to book a job." },
        { kind: "p", text: "Nobody is doing a bad job. It’s just what happens when the only person who knows the ETA is driving." },
        { kind: "check", text: "How many of today’s incoming calls were customers asking when the tech would show up?" },
      ],
    },
    {
      heading: "3. Parts leave the truck with no job attached",
      blocks: [
        { kind: "p", text: "A tech pulls a capacitor off the truck, uses it and forgets to write it down. Multiply that by a few trucks and a few weeks, and the count stops matching the shelf. Nobody stole anything. It just never got logged." },
        { kind: "p", text: "Then the next tech rolls to a job, opens the bin, and the part isn’t there. That’s a second trip, a supply-house run, or a customer who waits another day." },
        { kind: "example", label: "Example math, not a real shop’s numbers", text: "Say a truck trip costs you $75 in drive time and fuel, and a missing part causes ten extra trips a month. That’s $750 a month you never see on a report. Plug in your own numbers." },
        { kind: "check", text: "When was your truck stock last counted against what the clipboard says should be there?" },
      ],
    },
    {
      heading: "4. Quotes sit in someone’s truck",
      blocks: [
        { kind: "p", text: "The customer said yes on the spot. The paper quote went in the door pocket. By the time it gets back to the office, typed up and signed, the customer has had three days to change their mind or get a second opinion." },
        { kind: "check", text: "How long does it take in your office, start to finish, from “go ahead” to signed paperwork?" },
      ],
    },
    {
      heading: "5. The history walks out the door with the tech",
      blocks: [
        { kind: "p", text: "The board shows today. It doesn’t show that this customer had the same unit serviced last spring, which part went in, or the photo of the cracked heat exchanger your tech took on a personal phone. When that tech is off, or leaves, the history goes too." },
        { kind: "check", text: "If a repeat customer calls right now, can whoever answers pull up what you did there last time?" },
      ],
    },
    {
      heading: "So do you need software?",
      blocks: [
        { kind: "p", text: "Maybe not. If you’ve got two techs, a short day and an office manager with a great memory, the whiteboard might be fine. The questions above are worth asking either way. If you counted more than a handful of calls, trips or lost parts, the board is costing you more than it looks." },
        { kind: "p", text: "If you do look at software, look hard at how it’s priced, not just at the features. Ask about contracts, setup fees and what happens to your price next year." },
      ],
    },
    {
      heading: "What we built instead",
      blocks: [
        { kind: "p", text: "We’re a small, veteran-owned team in Norfolk. Chris, our founder, managed an HVAC distribution branch, so he knows the parts side of this business." },
        { kind: "p", text: "Nexus Field puts the whole shop on one board. Drag a job to a new tech and the schedule updates for everyone. Parts are tracked by warehouse and by truck, logged to the job, with low-stock alerts. Quotes are built from your parts catalog and signed on site. Every customer’s past jobs, photos and parts are in one record." },
        { kind: "p", text: "It’s **$59 per tech per month**, and that price holds for two years. There’s no contract and a minimal setup fee. Office and dispatch users are free, and parts inventory is in every plan." },
      ],
    },
  ],
  cta: {
    heading: "See it with your shop in mind.",
    text: "We’ll walk you through it based on how your shop actually runs, not a generic demo with fake data.",
    primary: { label: "Request a Demo", href: "/audit?type=demo" },
    secondary: { label: "See Nexus Field", href: "/nexus-field" },
  },
};
