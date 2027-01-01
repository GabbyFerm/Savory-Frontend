import { splitSteps } from "../../utils/splitSteps";

interface InstructionStepsProps {
  instructions: string;
}

/** The instructions as numbered steps, one for each line. A single line is shown without a number */
export default function InstructionSteps({ instructions }: InstructionStepsProps) {
  const steps = splitSteps(instructions);

  if (steps.length <= 1) {
    return <p className="max-w-prose break-words">{steps[0] ?? instructions}</p>;
  }

  return (
    <ol className="space-y-5">
      {steps.map((step, index) => (
        <li key={index} className="grid grid-cols-[2rem_1fr] gap-2">
          {/* The list already tells screen readers the number */}
          <span
            aria-hidden="true"
            className="font-display text-2xl leading-7 font-bold lining-nums text-darkTeal"
          >
            {index + 1}
          </span>
          <p className="min-w-0 max-w-prose break-words">{step}</p>
        </li>
      ))}
    </ol>
  );
}
