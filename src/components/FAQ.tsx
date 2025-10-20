export function FAQ() {
  const faqs = [
    {
      q: "What is VAGS?",
      a: "The Velmax Animal Grading System ensures fair, transparent livestock valuation.",
    },
    {
      q: "Who can join VELMAX?",
      a: "Suppliers, buyers, retailers, and community aggregators across Africa.",
    },
    {
      q: "Is there a cost to join?",
      a: "No. Joining the wishlist is free — registration opens at launch.",
    },
    {
      q: "Where does VELMAX operate?",
      a: "We start in Northern Nigeria, expanding to West Africa soon.",
    },
    {
      q: "When will the marketplace launch?",
      a: "The pilot goes live Q1 2026 with verified partners.",
    },
  ];

  return (
    <section id="faq">
      <h2>Frequently Asked Questions</h2>
      <div className="faq">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
