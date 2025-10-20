export function HowItWorks() {
  const steps = [
    {
      title: "Sign Up",
      text: "Join the VELMAX network as a buyer, supplier, or partner.",
    },
    {
      title: "Verify",
      text: "We validate profiles and grade livestock using our VAGS system.",
    },
    {
      title: "Match & Trade",
      text: "Our system connects verified buyers and suppliers seamlessly.",
    },
    {
      title: "Deliver & Track",
      text: "Logistics partners ensure on-time delivery and transparent tracking.",
    },
  ];

  return (
    <section id="how">
      <h2>How It Works</h2>
      <div className="steps">
        {steps.map((s) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
