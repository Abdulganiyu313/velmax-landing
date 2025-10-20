import { Section } from "./ui/Section";
import { Card } from "./ui/Card";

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

export function ValueProps() {
  return (
    <Section id="values" title="Why Choose VELMAX">
      <div className="grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <Card key={v.title}>
            <h3 className="text-lg font-semibold text-velmax-primary mb-2">
              {v.title}
            </h3>
            <p className="text-gray-600 text-sm">{v.text}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
