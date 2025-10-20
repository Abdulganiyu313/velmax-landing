import { Section } from "./ui/Section";

const faqs = [
  {
    q: "What is VAGS?",
    a: "The Velmax Animal Grading System ensures fair, transparent livestock valuation across markets.",
  },
  {
    q: "Who can join VELMAX?",
    a: "Suppliers, buyers, retailers, and community aggregators across Africa.",
  },
  {
    q: "Is there a cost to join?",
    a: "No. Joining the wishlist is free — full registration opens at launch.",
  },
  {
    q: "Where does VELMAX operate?",
    a: "We start in Northern Nigeria, expanding to West Africa soon.",
  },
  {
    q: "When will the marketplace launch?",
    a: "The pilot goes live Q1 2026 with verified partners and logistics fleets.",
  },
];

export function FAQ() {
  return (
    <Section id="faq" title="Frequently Asked Questions">
      <div className="space-y-6 max-w-3xl mx-auto">
        {faqs.map((f) => (
          <details key={f.q} className="border-b border-gray-200 pb-3">
            <summary className="cursor-pointer font-semibold text-velmax-primary mb-1">
              {f.q}
            </summary>
            <p className="text-gray-700 mt-2 text-sm">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
