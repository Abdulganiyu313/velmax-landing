export function ValueProps() {
  const values = [
    {
      title: "VELMAX Guarantee",
      text: "Every animal is graded and verified via VAGS for transparency and quality assurance.",
    },
    {
      title: "Installment Plans",
      text: "Buyers can split payments and suppliers receive guaranteed disbursement through our network.",
    },
    {
      title: "Verified Supply",
      text: "We connect trusted Northern producers directly to demand hubs in the South.",
    },
  ];

  return (
    <section id="values">
      <h2>Why Choose VELMAX</h2>
      <div className="cards">
        {values.map((v) => (
          <div className="card" key={v.title}>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
