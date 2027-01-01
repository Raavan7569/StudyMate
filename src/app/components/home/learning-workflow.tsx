const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Break difficult topics into simple explanations while retaining important academic concepts and terminology.",
  },
  {
    number: "02",
    title: "Remember",
    description:
      "Reinforce learning with memory maps, meaningful mnemonics, flashcards and revision support.",
  },
  {
    number: "03",
    title: "Write",
    description:
      "Transform understanding into complete, structured and examiner-ready answers suited to the required marks.",
  },
  {
    number: "04",
    title: "Score",
    description:
      "Practise independently and evaluate written answers to identify areas that need improvement.",
  },
];

export function LearningWorkflow() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            The StudyMate approach
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            More than answers.
            <span className="block text-blue-600">
              A complete learning journey.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            StudyMate connects understanding, memory, exam preparation
            and practice in one continuous learning experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
            >
              <span className="text-3xl font-bold tracking-tight text-blue-600">
                {step.number}
              </span>

              <h3 className="mt-8 text-xl font-bold text-slate-950">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}