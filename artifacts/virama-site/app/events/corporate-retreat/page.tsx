import type { Metadata } from "next";
import CorporateRetreat from "@/views/events/CorporateRetreat";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://virama.in/" },
      { "@type": "ListItem", position: 2, name: "Events", item: "https://virama.in/events" },
      { "@type": "ListItem", position: 3, name: "Corporate Retreat", item: "https://virama.in/events/corporate-retreat" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "What is the maximum group size for a corporate outing at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay accommodates up to 28 guests in a single exclusive booking. The property has 5 king-size AC rooms, 1 ten-bed bunker room and outdoor activity spaces designed for groups of 20–28. For teams larger than 28, call Radha K at +91 9886-523-779 to discuss overflow options." } },
      { "@type": "Question", name: "What team activities are included in a corporate outing at Virama?", acceptedAnswer: { "@type": "Answer", text: "Every booking includes: 5 rope activities, foosball table, badminton, outdoor projector, complimentary bonfire every evening and a nature walk through 3 acres and 4,000 trees. All activities are self-guided — no facilitator required." } },
      { "@type": "Question", name: "Is there a projector available for presentations at Virama Farm Stay?", acceptedAnswer: { "@type": "Answer", text: "Yes. Virama Farm Stay has an outdoor projector (approximately 120-inch screen) available for all bookings at no extra charge. It connects via HDMI and is used for team presentations, retrospectives, roadmap sessions, award nights or movie screenings under the open sky." } },
      { "@type": "Question", name: "Can we do a day outing at Virama without staying overnight?", acceptedAnswer: { "@type": "Answer", text: "Yes. Day outings run from 10am to 8pm and include full property access, all team activities (rope course, foosball, badminton, projector, bonfire), lunch, snacks and evening chai. Food is charged at ₹1,200/person additional. A day outing gives a team of 20 approximately 8 hours on the property." } },
      { "@type": "Question", name: "What is the pricing for a corporate outing for 20 people?", acceptedAnswer: { "@type": "Answer", text: "For 20 guests on Saturday: ₹42,000 stay + ₹24,000 food = ₹66,000 total (₹3,300/person), including activities, pool, bonfire and meals. Sunday–Friday: 20 × ₹3,100 stay + 20 × ₹1,200 food = ₹86,000 total (₹4,300/person)." } },
      { "@type": "Question", name: "Is the property exclusively ours during the corporate outing?", acceptedAnswer: { "@type": "Answer", text: "Yes. Every booking at Virama Farm Stay is an exclusive property booking — no other guests are on the property during your team's stay. This means all 6 rooms, the pool, the rope course, the projector, the bonfire area and the kitchen are used only by your team." } },
      { "@type": "Question", name: "How far is Virama Farm Stay from Bangalore for a corporate outing?", acceptedAnswer: { "@type": "Answer", text: "Virama Farm Stay is 45km from Bangalore city centre — approximately 1 hour via Mysore Road or Magadi Road. For a corporate team, this means leaving Bangalore by 2pm on a Friday and arriving in time for rope activities at 3:30pm." } },
      { "@type": "Question", name: "What information should I give Radha K when making an enquiry?", acceptedAnswer: { "@type": "Answer", text: "Share: (1) your team size, (2) preferred dates (weekday or weekend), (3) day outing or overnight retreat, (4) any dietary requirements (vegetarian/Jain/other), (5) whether you need the projector for presentations. WhatsApp or call Radha K at +91 9886-523-779." } },
    ],
  },
];

export const metadata: Metadata = {
  title: "Corporate Outing Near Bangalore | Team Retreat & Offsite",
  description:
    "Plan your corporate team outing near Bangalore at Virama Farm Stay — private property, bonfire, pool, rope activities, foosball, badminton, and catered meals.",
  alternates: { canonical: "https://virama.in/events/corporate-retreat" },
  openGraph: {
    title: "Corporate Outing Near Bangalore | Team Retreat & Offsite | Virama",
    description: "Private farm property near Bangalore for corporate retreats — bonfire, pool, rope activities, foosball, badminton, catered meals.",
    url: "https://virama.in/events/corporate-retreat",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
      <CorporateRetreat />
    </>
  );
}
