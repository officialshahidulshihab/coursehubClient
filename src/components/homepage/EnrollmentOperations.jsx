const features = [
  {
    number: "01",
    title: "Structured Cohort Curriculum",
    description:
      "Every syllabus organizes recorded modules, practical labs, and clear completion milestones in one workspace.",
  },
  {
    number: "02",
    title: "Local BDT Payment Clarity",
    description:
      "Transparent tuition in Bangladeshi Taka with bKash, Nagad, Rocket, and SSLCommerz bank card checkout.",
  },
  {
    number: "03",
    title: "Unified Student & Instructor Views",
    description:
      "Track enrollment progress, manage notes, approve seats, and reconcile payment receipts without spreadsheets.",
  },
  {
    number: "04",
    title: "Accessible Across Every Device",
    description:
      "Engineered on a disciplined 8px spacing scale with WCAG-verified contrast from 375px mobile to wide desktop.",
  },
];
const EnrollmentOperations = () => {
    return (
        <section className="w-full border-y border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.7fr] lg:gap-16">
          {/* Left Content */}
          <div className="max-w-md">
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
              Built for clear enrollment operations
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#475569] sm:text-base">
              Students, instructors, and platform administrators work from
              the same consistent interface and design system.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="border-t border-[#E2E8F0] pt-6"
              >
                <span className="text-xs font-medium text-[#2563EB]">
                  {feature.number}
                </span>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-[#0F172A]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    );
};

export default EnrollmentOperations;