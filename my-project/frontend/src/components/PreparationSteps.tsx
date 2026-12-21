import type { PreparationStep } from "../types";

export function PreparationSteps({
  steps,
  language
}: {
  steps: PreparationStep[];
  language: "en" | "de";
}) {
  return (
    <section>
      <h3>{language === "en" ? "Preparation" : "Zubereitung"}</h3>
      <ol className="steps">
        {steps
          .slice()
          .sort((a, b) => a.position - b.position)
          .map((step) => (
            <li key={step.position}>{step.instruction}</li>
          ))}
      </ol>
    </section>
  );
}
