export default function Stats() {
  const measurements = [
    { label: "Height", value: "5' 10\" / 178cm" },
    { label: "Bust", value: "34\"" },
    { label: "Waist", value: "25\"" },
    { label: "Hips", value: "35\"" },
    { label: "Shoe", value: "9 US" },
    { label: "Hair", value: "Brown" },
    { label: "Eyes", value: "Brown" },
  ];

  return (
    <section id="stats" className="py-24 bg-brand-gray px-6">
      <div className="max-w-4xl mx-auto border-t border-black pt-12">
        <h2 className="font-serif text-4xl mb-12 tracking-tight">The Profile</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
          {measurements.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2">
                {item.label}
              </span>
              <span className="font-sans text-lg font-medium tracking-tight">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}