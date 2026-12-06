import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 5 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_05_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U05-L01": {
    objectiveKey: "content.u05l01.objective",
    situationKey: "content.u05l01.situation",
    discoverKey: "content.u05l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u05l01.manipulate.instruction",
      hintKey: "content.u05l01.manipulate.hint",
      strongHintKey: "content.u05l01.manipulate.strongHint",
      exercise: {
        kind: "fraction-shade",
        id: "u05l01-manipulate",
        parts: 10,
        shaded: 8,
        hideTarget: true
      }
    },
    exampleMethodKey: "content.u05l01.example.steps",
    examplePromptKeys: [
      "content.u05l01.example.easy",
      "content.u05l01.example.medium",
      "content.u05l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l01.practice.hint",
      strongHintKey: "content.u05l01.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l01-practice",
        promptKey: "content.u05l01.practice.prompt",
        answer: 0.8
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l01.reflect.hint",
      strongHintKey: "content.u05l01.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l01-reflect",
        promptKey: "content.u05l01.reflect.prompt",
        answer: 0.07
      }
    },
    play: {
      titleKey: "content.u05l01.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l01.play.hint",
      strongHintKey: "content.u05l01.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l01-play",
        promptKey: "content.u05l01.play.prompt",
        answer: 0.45,
        choices: [
          4.5,
          0.045,
          0.45
        ]
      }
    },
    rememberKey: "content.u05l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u05l01.check.hint",
      strongHintKey: "content.u05l01.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u05l01-check",
        promptKey: "content.u05l01.check.prompt",
        choiceKeys: [
          "content.u05l01.check.c0",
          "content.u05l01.check.c1",
          "content.u05l01.check.c2"
        ],
        answerIndex: 1
      }
    }
  },
  "MATH-5P-U05-L02": {
    objectiveKey: "content.u05l02.objective",
    situationKey: "content.u05l02.situation",
    discoverKey: "content.u05l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u05l02.manipulate.instruction",
      hintKey: "content.u05l02.manipulate.hint",
      strongHintKey: "content.u05l02.manipulate.strongHint",
      exercise: {
        kind: "number-order",
        id: "u05l02-manipulate",
        values: [
          2.45,
          2.05,
          2.5
        ],
        direction: "descending"
      }
    },
    exampleMethodKey: "content.u05l02.example.steps",
    examplePromptKeys: [
      "content.u05l02.example.easy",
      "content.u05l02.example.medium",
      "content.u05l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.compare",
      hintKey: "content.u05l02.practice.hint",
      strongHintKey: "content.u05l02.practice.strongHint",
      exercise: {
        kind: "compare-numbers",
        id: "u05l02-practice",
        items: [
          {
            left: 3.7,
            right: 3.68
          },
          {
            left: 0.09,
            right: 0.1
          },
          {
            left: 12.305,
            right: 12.35
          }
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.range",
      hintKey: "content.u05l02.reflect.hint",
      strongHintKey: "content.u05l02.reflect.strongHint",
      exercise: {
        kind: "number-in-range",
        id: "u05l02-reflect",
        min: 4.2,
        max: 4.3
      }
    },
    play: {
      titleKey: "content.u05l02.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u05l02.play.hint",
      strongHintKey: "content.u05l02.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u05l02-play",
        promptKey: "content.u05l02.play.prompt",
        choiceKeys: [
          "content.u05l02.play.c0",
          "content.u05l02.play.c1",
          "content.u05l02.play.c2"
        ],
        answerIndex: 2,
        visual: {
          kind: "number-line",
          from: 2,
          to: 3,
          step: 0.1,
          marks: [
            2.75,
            2.2,
            2.45
          ]
        }
      }
    },
    rememberKey: "content.u05l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.orderAscending",
      hintKey: "content.u05l02.check.hint",
      strongHintKey: "content.u05l02.check.strongHint",
      exercise: {
        kind: "number-order",
        id: "u05l02-check",
        values: [
          0.9,
          0.09,
          0.99
        ],
        direction: "ascending"
      }
    }
  },
  "MATH-5P-U05-L03": {
    objectiveKey: "content.u05l03.objective",
    situationKey: "content.u05l03.situation",
    discoverKey: "content.u05l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u05l03.manipulate.instruction",
      hintKey: "content.u05l03.manipulate.hint",
      strongHintKey: "content.u05l03.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u05l03-manipulate",
        promptKey: "content.u05l03.manipulate.prompt",
        choiceKeys: [
          "content.u05l03.manipulate.c0",
          "content.u05l03.manipulate.c1",
          "content.u05l03.manipulate.c2"
        ],
        answerIndex: 2
      }
    },
    exampleMethodKey: "content.u05l03.example.steps",
    examplePromptKeys: [
      "content.u05l03.example.easy",
      "content.u05l03.example.medium",
      "content.u05l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l03.practice.hint",
      strongHintKey: "content.u05l03.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l03-practice",
        promptKey: "content.u05l03.practice.prompt",
        answer: 9.18
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l03.reflect.hint",
      strongHintKey: "content.u05l03.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l03-reflect",
        promptKey: "content.u05l03.reflect.prompt",
        answer: 2.75
      }
    },
    play: {
      titleKey: "content.u05l03.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u05l03.play.hint",
      strongHintKey: "content.u05l03.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u05l03-play",
        promptKey: "content.u05l03.play.prompt",
        choiceKeys: [
          "content.u05l03.play.c0",
          "content.u05l03.play.c1",
          "content.u05l03.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u05l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l03.check.hint",
      strongHintKey: "content.u05l03.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l03-check",
        promptKey: "content.u05l03.check.prompt",
        answer: 6.35
      }
    }
  },
  "MATH-5P-U05-L04": {
    objectiveKey: "content.u05l04.objective",
    situationKey: "content.u05l04.situation",
    discoverKey: "content.u05l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u05l04.manipulate.instruction",
      hintKey: "content.u05l04.manipulate.hint",
      strongHintKey: "content.u05l04.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l04-manipulate",
        promptKey: "content.u05l04.manipulate.prompt",
        answer: 5,
        unitKey: "content.common.unit.m"
      }
    },
    exampleMethodKey: "content.u05l04.example.steps",
    examplePromptKeys: [
      "content.u05l04.example.easy",
      "content.u05l04.example.medium",
      "content.u05l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l04.practice.hint",
      strongHintKey: "content.u05l04.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l04-practice",
        promptKey: "content.u05l04.practice.prompt",
        answer: 14.4
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l04.reflect.hint",
      strongHintKey: "content.u05l04.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l04-reflect",
        promptKey: "content.u05l04.reflect.prompt",
        answer: 6252.5,
        unitKey: "content.common.unit.fc"
      }
    },
    play: {
      titleKey: "content.u05l04.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l04.play.hint",
      strongHintKey: "content.u05l04.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l04-play",
        promptKey: "content.u05l04.play.prompt",
        answer: 7.05,
        choices: [
          6.95,
          70.5,
          7.05
        ],
        unitKey: "content.common.unit.m"
      }
    },
    rememberKey: "content.u05l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05l04.check.hint",
      strongHintKey: "content.u05l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05l04-check",
        promptKey: "content.u05l04.check.prompt",
        answer: 6
      }
    }
  }
};

export const UNIT_05_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u05eval.q1.hint",
      strongHintKey: "content.u05eval.q1.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u05eval-q1",
        promptKey: "content.u05eval.q1.prompt",
        choiceKeys: [
          "content.u05eval.q1.c0",
          "content.u05eval.q1.c1",
          "content.u05eval.q1.c2"
        ],
        answerIndex: 0
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.orderAscending",
      hintKey: "content.u05eval.q2.hint",
      strongHintKey: "content.u05eval.q2.strongHint",
      exercise: {
        kind: "number-order",
        id: "u05eval-q2",
        values: [
          0.99,
          0.09,
          0.9
        ],
        direction: "ascending"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05eval.q3.hint",
      strongHintKey: "content.u05eval.q3.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05eval-q3",
        promptKey: "content.u05eval.q3.prompt",
        answer: 6.35
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u05eval.q4.hint",
      strongHintKey: "content.u05eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u05eval-q4",
        promptKey: "content.u05eval.q4.prompt",
        answer: 6
      }
    }
  ]
};
