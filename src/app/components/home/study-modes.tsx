const modes = [
  {
    number: "01",
    title: "Material-Based Mode",
    description:
      "Turn your study materials into clear explanations and complete, exam-ready answers.",
    features: [
      "Upload PDFs, notes and images",
      "Use your materials as primary context",
      "Preserve important academic terminology",
    ],
    icon: "file",
    theme: "blue",
  },
  {
    number: "02",
    title: "Direct-Question Mode",
    description:
      "Start with a question. Get a structured explanation without needing to upload anything.",
    features: [
      "Ask questions directly",
      "Understand concepts step by step",
      "Prepare structured academic answers",
    ],
    icon: "question",
    theme: "green",
  },
];

export function StudyModes() {
  return (
    <section
      id="study-workspace"
      className="bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Your study workspace
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Start learning your way.
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Whether you have study materials or just a question,
            StudyMate gives you a place to begin.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {modes.map((mode) => {
            const isBlue = mode.theme === "blue";

            return (
              <article
                key={mode.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${
                      isBlue
                        ? "bg-blue-50 text-blue-600"
                        : "bg-emerald-50 text-emerald-600"
                    }`}
                    aria-hidden="true"
                  >
                    {isBlue ? "▤" : "?"}
                  </span>

                  <span className="text-sm font-semibold tracking-widest text-slate-400">
                    {mode.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-950">
                  {mode.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {mode.description}
                </p>

                <ul className="mt-7 space-y-3">
                  {mode.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <span
                        className={`mt-0.5 font-bold ${
                          isBlue ? "text-blue-600" : "text-emerald-600"
                        }`}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}