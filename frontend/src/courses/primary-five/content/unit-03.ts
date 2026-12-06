import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 3 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_03_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U03-L01": {
    objectiveKey: "content.u03l01.objective",
    situationKey: "content.u03l01.situation",
    discoverKey: "content.u03l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u03l01.manipulate.instruction",
      hintKey: "content.u03l01.manipulate.hint",
      strongHintKey: "content.u03l01.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03l01-manipulate",
        promptKey: "content.u03l01.manipulate.prompt",
        choiceKeys: [
          "content.u03l01.manipulate.c0",
          "content.u03l01.manipulate.c1",
          "content.u03l01.manipulate.c2"
        ],
        answerIndex: 1
      }
    },
    exampleMethodKey: "content.u03l01.example.steps",
    examplePromptKeys: [
      "content.u03l01.example.easy",
      "content.u03l01.example.medium",
      "content.u03l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u03l01.practice.hint",
      strongHintKey: "content.u03l01.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03l01-practice",
        promptKey: "content.u03l01.practice.prompt",
        choiceKeys: [
          "content.u03l01.practice.c0",
          "content.u03l01.practice.c1",
          "content.u03l01.practice.c2"
        ],
        answerIndex: 2
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l01.reflect.hint",
      strongHintKey: "content.u03l01.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l01-reflect",
        promptKey: "content.u03l01.reflect.prompt",
        answer: 12
      }
    },
    play: {
      titleKey: "content.u03l01.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l01.play.hint",
      strongHintKey: "content.u03l01.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l01-play",
        promptKey: "content.u03l01.play.prompt",
        answer: 5,
        choices: [
          4,
          9,
          5
        ],
        unitKey: "content.common.unit.rectangles"
      }
    },
    rememberKey: "content.u03l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u03l01.check.hint",
      strongHintKey: "content.u03l01.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03l01-check",
        promptKey: "content.u03l01.check.prompt",
        choiceKeys: [
          "content.u03l01.check.c0",
          "content.u03l01.check.c1",
          "content.u03l01.check.c2"
        ],
        answerIndex: 0
      }
    }
  },
  "MATH-5P-U03-L02": {
    objectiveKey: "content.u03l02.objective",
    situationKey: "content.u03l02.situation",
    discoverKey: "content.u03l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u03l02.manipulate.instruction",
      hintKey: "content.u03l02.manipulate.hint",
      strongHintKey: "content.u03l02.manipulate.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u03l02-manipulate",
        operation: "x",
        operands: [
          248,
          36
        ]
      }
    },
    exampleMethodKey: "content.u03l02.example.steps",
    examplePromptKeys: [
      "content.u03l02.example.easy",
      "content.u03l02.example.medium",
      "content.u03l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.u03l02.practice.hint",
      strongHintKey: "content.u03l02.practice.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u03l02-practice",
        operation: "x",
        operands: [
          425,
          38
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l02.reflect.hint",
      strongHintKey: "content.u03l02.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l02-reflect",
        promptKey: "content.u03l02.reflect.prompt",
        answer: 40000,
        choices: [
          4000,
          40000,
          400000
        ]
      }
    },
    play: {
      titleKey: "content.u03l02.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u03l02.play.hint",
      strongHintKey: "content.u03l02.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03l02-play",
        promptKey: "content.u03l02.play.prompt",
        choiceKeys: [
          "content.u03l02.play.c0",
          "content.u03l02.play.c1",
          "content.u03l02.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u03l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l02.check.hint",
      strongHintKey: "content.u03l02.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l02-check",
        promptKey: "content.u03l02.check.prompt",
        answer: 37944
      }
    }
  },
  "MATH-5P-U03-L03": {
    objectiveKey: "content.u03l03.objective",
    situationKey: "content.u03l03.situation",
    discoverKey: "content.u03l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u03l03.manipulate.instruction",
      hintKey: "content.u03l03.manipulate.hint",
      strongHintKey: "content.u03l03.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l03-manipulate",
        promptKey: "content.u03l03.manipulate.prompt",
        answer: 1,
        unitKey: "content.common.unit.times"
      }
    },
    exampleMethodKey: "content.u03l03.example.steps",
    examplePromptKeys: [
      "content.u03l03.example.easy",
      "content.u03l03.example.medium",
      "content.u03l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l03.practice.hint",
      strongHintKey: "content.u03l03.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l03-practice",
        promptKey: "content.u03l03.practice.prompt",
        answer: 364
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u03l03.reflect.hint",
      strongHintKey: "content.u03l03.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03l03-reflect",
        promptKey: "content.u03l03.reflect.prompt",
        choiceKeys: [
          "content.u03l03.reflect.c0",
          "content.u03l03.reflect.c1",
          "content.u03l03.reflect.c2"
        ],
        answerIndex: 1
      }
    },
    play: {
      titleKey: "content.u03l03.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l03.play.hint",
      strongHintKey: "content.u03l03.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l03-play",
        promptKey: "content.u03l03.play.prompt",
        answer: 128
      }
    },
    rememberKey: "content.u03l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l03.check.hint",
      strongHintKey: "content.u03l03.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l03-check",
        promptKey: "content.u03l03.check.prompt",
        answer: 324
      }
    }
  },
  "MATH-5P-U03-L04": {
    objectiveKey: "content.u03l04.objective",
    situationKey: "content.u03l04.situation",
    discoverKey: "content.u03l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u03l04.manipulate.instruction",
      hintKey: "content.u03l04.manipulate.hint",
      strongHintKey: "content.u03l04.manipulate.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u03l04-manipulate",
        promptKey: "content.u03l04.manipulate.prompt",
        fields: [
          {
            unitKey: "content.common.unit.packs",
            answer: 7
          },
          {
            unitKey: "content.common.unit.leftover",
            answer: 5
          }
        ]
      }
    },
    exampleMethodKey: "content.u03l04.example.steps",
    examplePromptKeys: [
      "content.u03l04.example.easy",
      "content.u03l04.example.medium",
      "content.u03l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u03l04.practice.hint",
      strongHintKey: "content.u03l04.practice.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u03l04-practice",
        promptKey: "content.u03l04.practice.prompt",
        fields: [
          {
            unitKey: "content.common.unit.boxes",
            answer: 21
          },
          {
            unitKey: "content.common.unit.leftover",
            answer: 11
          }
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u03l04.reflect.hint",
      strongHintKey: "content.u03l04.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03l04-reflect",
        promptKey: "content.u03l04.reflect.prompt",
        choiceKeys: [
          "content.u03l04.reflect.c0",
          "content.u03l04.reflect.c1",
          "content.u03l04.reflect.c2"
        ],
        answerIndex: 2
      }
    },
    play: {
      titleKey: "content.u03l04.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u03l04.play.hint",
      strongHintKey: "content.u03l04.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03l04-play",
        promptKey: "content.u03l04.play.prompt",
        choiceKeys: [
          "content.u03l04.play.c0",
          "content.u03l04.play.c1",
          "content.u03l04.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u03l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03l04.check.hint",
      strongHintKey: "content.u03l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03l04-check",
        promptKey: "content.u03l04.check.prompt",
        answer: 26,
        unitKey: "content.common.unit.teams"
      }
    }
  }
};

export const UNIT_03_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u03eval.q1.hint",
      strongHintKey: "content.u03eval.q1.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u03eval-q1",
        promptKey: "content.u03eval.q1.prompt",
        choiceKeys: [
          "content.u03eval.q1.c0",
          "content.u03eval.q1.c1",
          "content.u03eval.q1.c2"
        ],
        answerIndex: 1
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.u03eval.q2.hint",
      strongHintKey: "content.u03eval.q2.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u03eval-q2",
        operation: "x",
        operands: [
          306,
          124
        ]
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03eval.q3.hint",
      strongHintKey: "content.u03eval.q3.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03eval-q3",
        promptKey: "content.u03eval.q3.prompt",
        answer: 324
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u03eval.q4.hint",
      strongHintKey: "content.u03eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u03eval-q4",
        promptKey: "content.u03eval.q4.prompt",
        answer: 26,
        unitKey: "content.common.unit.teams"
      }
    }
  ]
};
