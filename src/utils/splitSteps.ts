/** Matches what people write before a step, such as "1. ", "2) ", "Step 3: " or "- " */
const STEP_MARKER = /^(?:(?:step\s*)?\d+[.):]|[-•*])\s+/i;

/** Makes one step of each line in the instructions. Empty lines are left out */
export const splitSteps = (instructions: string) =>
  instructions
    .split("\n")
    .map((line) => line.trim().replace(STEP_MARKER, ""))
    .filter(Boolean);
