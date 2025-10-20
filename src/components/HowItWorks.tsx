import { Section } from "./ui/Section";

const steps = [
  {
    title: "1. Sign Up",
    text: "Join the VELMAX network as a buyer, supplier, or partner.",
  },
  {
    title: "2. Verify",
    text: "We validate profiles and grade livestock using our VAGS system.",
  },
  {
    title: "3. Match & Trade",
    text: "Our system connects verified buyers and suppliers seamlessly.",
  },
  {
    title: "4. Deliver & Track",
    text: "Logistics partners ensure on-time delivery and transparent tracking.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how" title="How It Works">
      <div className="grid md:grid-cols-4 gap-8 text-center">
        {steps.map((s) => (
          <div key={s.title}>
            <div className="text-3xl font-bold text-velmax-accent mb-2">
              {s.title}
            </div>
            <p className="text-gray-700 text-sm">{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
