export function CredibilityStrip() {
  const partners = ["NIAE", "SMEDAN", "AFEX", "NIRSAL", "AgroAllied"];

  return (
    <section className="bg-white border-t border-b py-8">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-8 text-gray-500">
        {partners.map((p) => (
          <span key={p} className="text-sm font-medium">
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}
