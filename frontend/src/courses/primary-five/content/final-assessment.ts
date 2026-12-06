import type { EvaluationContent } from "./lesson-content";

// Grand bilan final de la 5e primaire (10 questions), rattaché au module 10.
export const PRIMARY_FIVE_FINAL_ASSESSMENT: EvaluationContent = {
  introKey: "content.bilan.intro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.bilan.q1.hint",
      strongHintKey: "content.bilan.q1.strongHint",
      exercise: {
        kind: "text-choice",
        id: "bilan-q1",
        promptKey: "content.bilan.q1.prompt",
        choiceKeys: [
          "content.bilan.q1.c0",
          "content.bilan.q1.c1",
          "content.bilan.q1.c2"
        ],
        answerIndex: 0
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.bilan.q2.hint",
      strongHintKey: "content.bilan.q2.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "bilan-q2",
        promptKey: "content.bilan.q2.prompt",
        answer: 490000
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.bilan.q3.hint",
      strongHintKey: "content.bilan.q3.strongHint",
      exercise: {
        kind: "column-calc",
        id: "bilan-q3",
        operation: "+",
        operands: [
          78965,
          146807
        ]
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.bilan.q4.hint",
      strongHintKey: "content.bilan.q4.strongHint",
      exercise: {
        kind: "column-calc",
        id: "bilan-q4",
        operation: "-",
        operands: [
          500000,
          287654
        ]
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.bilan.q5.hint",
      strongHintKey: "content.bilan.q5.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "bilan-q5",
        promptKey: "content.bilan.q5.prompt",
        answer: 40500
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.bilan.q6.hint",
      strongHintKey: "content.bilan.q6.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "bilan-q6",
        promptKey: "content.bilan.q6.prompt",
        answer: 364
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.bilan.q7.hint",
      strongHintKey: "content.bilan.q7.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "bilan-q7",
        promptKey: "content.bilan.q7.prompt",
        answer: 48
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.bilan.q8.hint",
      strongHintKey: "content.bilan.q8.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "bilan-q8",
        promptKey: "content.bilan.q8.prompt",
        answer: 12.45
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.bilan.q9.hint",
      strongHintKey: "content.bilan.q9.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "bilan-q9",
        promptKey: "content.bilan.q9.prompt",
        answer: 56,
        unitKey: "content.common.unit.cm2"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.bilan.q10.hint",
      strongHintKey: "content.bilan.q10.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "bilan-q10",
        promptKey: "content.bilan.q10.prompt",
        answer: 20
      }
    }
  ]
};
