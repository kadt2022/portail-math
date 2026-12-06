import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 8 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_08_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U08-L01": {
    objectiveKey: "content.u08l01.objective",
    situationKey: "content.u08l01.situation",
    discoverKey: "content.u08l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u08l01.manipulate.instruction",
      hintKey: "content.u08l01.manipulate.hint",
      strongHintKey: "content.u08l01.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l01-manipulate",
        promptKey: "content.u08l01.manipulate.prompt",
        choiceKeys: [
          "content.u08l01.manipulate.c0",
          "content.u08l01.manipulate.c1",
          "content.u08l01.manipulate.c2"
        ],
        answerIndex: 1,
        visual: {
          kind: "shape",
          shape: "rhombus"
        }
      }
    },
    exampleMethodKey: "content.u08l01.example.steps",
    examplePromptKeys: [
      "content.u08l01.example.easy",
      "content.u08l01.example.medium",
      "content.u08l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08l01.practice.hint",
      strongHintKey: "content.u08l01.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l01-practice",
        promptKey: "content.u08l01.practice.prompt",
        choiceKeys: [
          "content.u08l01.practice.c0",
          "content.u08l01.practice.c1",
          "content.u08l01.practice.c2"
        ],
        answerIndex: 2,
        visual: {
          kind: "shape",
          shape: "isosceles-triangle"
        }
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l01.reflect.hint",
      strongHintKey: "content.u08l01.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l01-reflect",
        promptKey: "content.u08l01.reflect.prompt",
        answer: 4,
        unitKey: "content.common.unit.angles"
      }
    },
    play: {
      titleKey: "content.u08l01.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08l01.play.hint",
      strongHintKey: "content.u08l01.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l01-play",
        promptKey: "content.u08l01.play.prompt",
        choiceKeys: [
          "content.u08l01.play.c0",
          "content.u08l01.play.c1",
          "content.u08l01.play.c2"
        ],
        answerIndex: 0
      }
    },
    rememberKey: "content.u08l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08l01.check.hint",
      strongHintKey: "content.u08l01.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l01-check",
        promptKey: "content.u08l01.check.prompt",
        choiceKeys: [
          "content.u08l01.check.c0",
          "content.u08l01.check.c1",
          "content.u08l01.check.c2"
        ],
        answerIndex: 0,
        visual: {
          kind: "shape",
          shape: "trapezoid"
        }
      }
    }
  },
  "MATH-5P-U08-L02": {
    objectiveKey: "content.u08l02.objective",
    situationKey: "content.u08l02.situation",
    discoverKey: "content.u08l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u08l02.manipulate.instruction",
      hintKey: "content.u08l02.manipulate.hint",
      strongHintKey: "content.u08l02.manipulate.strongHint",
      exercise: {
        kind: "step-order",
        id: "u08l02-manipulate",
        stepKeys: [
          "content.u08l02.manipulate.s0",
          "content.u08l02.manipulate.s1",
          "content.u08l02.manipulate.s2",
          "content.u08l02.manipulate.s3"
        ]
      }
    },
    exampleMethodKey: "content.u08l02.example.steps",
    examplePromptKeys: [
      "content.u08l02.example.easy",
      "content.u08l02.example.medium",
      "content.u08l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08l02.practice.hint",
      strongHintKey: "content.u08l02.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l02-practice",
        promptKey: "content.u08l02.practice.prompt",
        choiceKeys: [
          "content.u08l02.practice.c0",
          "content.u08l02.practice.c1",
          "content.u08l02.practice.c2"
        ],
        answerIndex: 1
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08l02.reflect.hint",
      strongHintKey: "content.u08l02.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l02-reflect",
        promptKey: "content.u08l02.reflect.prompt",
        choiceKeys: [
          "content.u08l02.reflect.c0",
          "content.u08l02.reflect.c1",
          "content.u08l02.reflect.c2"
        ],
        answerIndex: 0
      }
    },
    play: {
      titleKey: "content.u08l02.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08l02.play.hint",
      strongHintKey: "content.u08l02.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l02-play",
        promptKey: "content.u08l02.play.prompt",
        choiceKeys: [
          "content.u08l02.play.c0",
          "content.u08l02.play.c1",
          "content.u08l02.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u08l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l02.check.hint",
      strongHintKey: "content.u08l02.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l02-check",
        promptKey: "content.u08l02.check.prompt",
        answer: 6,
        unitKey: "content.common.unit.cm",
        visual: {
          kind: "shape",
          shape: "circle"
        }
      }
    }
  },
  "MATH-5P-U08-L03": {
    objectiveKey: "content.u08l03.objective",
    situationKey: "content.u08l03.situation",
    discoverKey: "content.u08l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u08l03.manipulate.instruction",
      hintKey: "content.u08l03.manipulate.hint",
      strongHintKey: "content.u08l03.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l03-manipulate",
        promptKey: "content.u08l03.manipulate.prompt",
        answer: 50,
        unitKey: "content.common.unit.m",
        visual: {
          kind: "shape",
          shape: "rectangle"
        }
      }
    },
    exampleMethodKey: "content.u08l03.example.steps",
    examplePromptKeys: [
      "content.u08l03.example.easy",
      "content.u08l03.example.medium",
      "content.u08l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l03.practice.hint",
      strongHintKey: "content.u08l03.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l03-practice",
        promptKey: "content.u08l03.practice.prompt",
        answer: 48,
        unitKey: "content.common.unit.cm"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l03.reflect.hint",
      strongHintKey: "content.u08l03.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l03-reflect",
        promptKey: "content.u08l03.reflect.prompt",
        answer: 22,
        unitKey: "content.common.unit.cm"
      }
    },
    play: {
      titleKey: "content.u08l03.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08l03.play.hint",
      strongHintKey: "content.u08l03.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08l03-play",
        promptKey: "content.u08l03.play.prompt",
        choiceKeys: [
          "content.u08l03.play.c0",
          "content.u08l03.play.c1",
          "content.u08l03.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u08l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l03.check.hint",
      strongHintKey: "content.u08l03.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l03-check",
        promptKey: "content.u08l03.check.prompt",
        answer: 15,
        unitKey: "content.common.unit.m"
      }
    }
  },
  "MATH-5P-U08-L04": {
    objectiveKey: "content.u08l04.objective",
    situationKey: "content.u08l04.situation",
    discoverKey: "content.u08l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u08l04.manipulate.instruction",
      hintKey: "content.u08l04.manipulate.hint",
      strongHintKey: "content.u08l04.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l04-manipulate",
        promptKey: "content.u08l04.manipulate.prompt",
        answer: 24,
        unitKey: "content.common.unit.unitSquares"
      }
    },
    exampleMethodKey: "content.u08l04.example.steps",
    examplePromptKeys: [
      "content.u08l04.example.easy",
      "content.u08l04.example.medium",
      "content.u08l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l04.practice.hint",
      strongHintKey: "content.u08l04.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l04-practice",
        promptKey: "content.u08l04.practice.prompt",
        answer: 120,
        unitKey: "content.common.unit.m2"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l04.reflect.hint",
      strongHintKey: "content.u08l04.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l04-reflect",
        promptKey: "content.u08l04.reflect.prompt",
        answer: 42,
        unitKey: "content.common.unit.cm2",
        visual: {
          kind: "shape",
          shape: "right-triangle"
        }
      }
    },
    play: {
      titleKey: "content.u08l04.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l04.play.hint",
      strongHintKey: "content.u08l04.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l04-play",
        promptKey: "content.u08l04.play.prompt",
        answer: 30,
        unitKey: "content.common.unit.tiles"
      }
    },
    rememberKey: "content.u08l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08l04.check.hint",
      strongHintKey: "content.u08l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08l04-check",
        promptKey: "content.u08l04.check.prompt",
        answer: 81,
        unitKey: "content.common.unit.cm2",
        visual: {
          kind: "shape",
          shape: "square"
        }
      }
    }
  }
};

export const UNIT_08_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u08eval.q1.hint",
      strongHintKey: "content.u08eval.q1.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u08eval-q1",
        promptKey: "content.u08eval.q1.prompt",
        choiceKeys: [
          "content.u08eval.q1.c0",
          "content.u08eval.q1.c1",
          "content.u08eval.q1.c2"
        ],
        answerIndex: 2
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08eval.q2.hint",
      strongHintKey: "content.u08eval.q2.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08eval-q2",
        promptKey: "content.u08eval.q2.prompt",
        answer: 6,
        unitKey: "content.common.unit.cm"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08eval.q3.hint",
      strongHintKey: "content.u08eval.q3.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08eval-q3",
        promptKey: "content.u08eval.q3.prompt",
        answer: 15,
        unitKey: "content.common.unit.m"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u08eval.q4.hint",
      strongHintKey: "content.u08eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u08eval-q4",
        promptKey: "content.u08eval.q4.prompt",
        answer: 81,
        unitKey: "content.common.unit.cm2"
      }
    }
  ]
};
