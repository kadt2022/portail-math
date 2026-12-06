import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 1 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_01_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U01-L01": {
    objectiveKey: "content.u01l01.objective",
    situationKey: "content.u01l01.situation",
    discoverKey: "content.u01l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u01l01.manipulate.instruction",
      hintKey: "content.u01l01.manipulate.hint",
      strongHintKey: "content.u01l01.manipulate.strongHint",
      exercise: {
        kind: "place-value-build",
        id: "u01l01-manipulate",
        targets: [
          348726,
          902063
        ],
        maxDigit: 9
      }
    },
    exampleMethodKey: "content.u01l01.example.steps",
    examplePromptKeys: [
      "content.u01l01.example.easy",
      "content.u01l01.example.medium",
      "content.u01l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u01l01.practice.hint",
      strongHintKey: "content.u01l01.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u01l01-practice",
        promptKey: "content.u01l01.practice.prompt",
        choiceKeys: [
          "content.u01l01.practice.c0",
          "content.u01l01.practice.c1",
          "content.u01l01.practice.c2"
        ],
        answerIndex: 1
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l01.reflect.hint",
      strongHintKey: "content.u01l01.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l01-reflect",
        promptKey: "content.u01l01.reflect.prompt",
        answer: 902063
      }
    },
    play: {
      titleKey: "content.u01l01.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l01.play.hint",
      strongHintKey: "content.u01l01.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l01-play",
        promptKey: "content.u01l01.play.prompt",
        answer: 8,
        choices: [
          4,
          8,
          2
        ]
      }
    },
    rememberKey: "content.u01l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l01.check.hint",
      strongHintKey: "content.u01l01.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l01-check",
        promptKey: "content.u01l01.check.prompt",
        answer: 80000
      }
    }
  },
  "MATH-5P-U01-L02": {
    objectiveKey: "content.u01l02.objective",
    situationKey: "content.u01l02.situation",
    discoverKey: "content.u01l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u01l02.manipulate.instruction",
      hintKey: "content.u01l02.manipulate.hint",
      strongHintKey: "content.u01l02.manipulate.strongHint",
      exercise: {
        kind: "number-words-match",
        id: "u01l02-manipulate",
        items: [
          {
            value: 604018,
            direction: "digits-to-words",
            distractors: [
              640018,
              604180,
              600418
            ]
          },
          {
            value: 830042,
            direction: "words-to-digits",
            distractors: [
              803042,
              830420,
              83042
            ]
          }
        ]
      }
    },
    exampleMethodKey: "content.u01l02.example.steps",
    examplePromptKeys: [
      "content.u01l02.example.easy",
      "content.u01l02.example.medium",
      "content.u01l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l02.practice.hint",
      strongHintKey: "content.u01l02.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l02-practice",
        promptKey: "content.u01l02.practice.prompt",
        answer: 830042
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l02.reflect.hint",
      strongHintKey: "content.u01l02.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l02-reflect",
        promptKey: "content.u01l02.reflect.prompt",
        answer: 1000000
      }
    },
    play: {
      titleKey: "content.u01l02.play.title",
      instructionKey: "content.common.instruction.words",
      hintKey: "content.u01l02.play.hint",
      strongHintKey: "content.u01l02.play.strongHint",
      exercise: {
        kind: "number-words-match",
        id: "u01l02-play",
        items: [
          {
            value: 275106,
            direction: "digits-to-words",
            distractors: [
              257106,
              275160,
              275016
            ]
          },
          {
            value: 1000000,
            direction: "words-to-digits",
            distractors: [
              100000,
              999999,
              10000
            ]
          }
        ]
      }
    },
    rememberKey: "content.u01l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u01l02.check.hint",
      strongHintKey: "content.u01l02.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u01l02-check",
        promptKey: "content.u01l02.check.prompt",
        choiceKeys: [
          "content.u01l02.check.c0",
          "content.u01l02.check.c1",
          "content.u01l02.check.c2"
        ],
        answerIndex: 2
      }
    }
  },
  "MATH-5P-U01-L03": {
    objectiveKey: "content.u01l03.objective",
    situationKey: "content.u01l03.situation",
    discoverKey: "content.u01l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u01l03.manipulate.instruction",
      hintKey: "content.u01l03.manipulate.hint",
      strongHintKey: "content.u01l03.manipulate.strongHint",
      exercise: {
        kind: "compare-numbers",
        id: "u01l03-manipulate",
        items: [
          {
            left: 604018,
            right: 640018
          },
          {
            left: 99999,
            right: 100000
          },
          {
            left: 530200,
            right: 530020
          }
        ]
      }
    },
    exampleMethodKey: "content.u01l03.example.steps",
    examplePromptKeys: [
      "content.u01l03.example.easy",
      "content.u01l03.example.medium",
      "content.u01l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.compare",
      hintKey: "content.u01l03.practice.hint",
      strongHintKey: "content.u01l03.practice.strongHint",
      exercise: {
        kind: "compare-numbers",
        id: "u01l03-practice",
        items: [
          {
            left: 425980,
            right: 425908
          }
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u01l03.reflect.hint",
      strongHintKey: "content.u01l03.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u01l03-reflect",
        promptKey: "content.u01l03.reflect.prompt",
        choiceKeys: [
          "content.u01l03.reflect.c0",
          "content.u01l03.reflect.c1",
          "content.u01l03.reflect.c2"
        ],
        answerIndex: 1
      }
    },
    play: {
      titleKey: "content.u01l03.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u01l03.play.hint",
      strongHintKey: "content.u01l03.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u01l03-play",
        promptKey: "content.u01l03.play.prompt",
        choiceKeys: [
          "content.u01l03.play.c0",
          "content.u01l03.play.c1",
          "content.u01l03.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u01l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.orderAscending",
      hintKey: "content.u01l03.check.hint",
      strongHintKey: "content.u01l03.check.strongHint",
      exercise: {
        kind: "number-order",
        id: "u01l03-check",
        values: [
          98999,
          100001,
          99100
        ],
        direction: "ascending"
      }
    }
  },
  "MATH-5P-U01-L04": {
    objectiveKey: "content.u01l04.objective",
    situationKey: "content.u01l04.situation",
    discoverKey: "content.u01l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u01l04.manipulate.instruction",
      hintKey: "content.u01l04.manipulate.hint",
      strongHintKey: "content.u01l04.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u01l04-manipulate",
        promptKey: "content.u01l04.manipulate.prompt",
        choiceKeys: [
          "content.u01l04.manipulate.c0",
          "content.u01l04.manipulate.c1",
          "content.u01l04.manipulate.c2"
        ],
        answerIndex: 1,
        visual: {
          kind: "number-line",
          from: 40000,
          to: 50000,
          step: 1000,
          marks: [
            46580
          ]
        }
      }
    },
    exampleMethodKey: "content.u01l04.example.steps",
    examplePromptKeys: [
      "content.u01l04.example.easy",
      "content.u01l04.example.medium",
      "content.u01l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l04.practice.hint",
      strongHintKey: "content.u01l04.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l04-practice",
        promptKey: "content.u01l04.practice.prompt",
        answer: 83200
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l04.reflect.hint",
      strongHintKey: "content.u01l04.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l04-reflect",
        promptKey: "content.u01l04.reflect.prompt",
        answer: 500000,
        choices: [
          400000,
          500000,
          600000
        ]
      }
    },
    play: {
      titleKey: "content.u01l04.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l04.play.hint",
      strongHintKey: "content.u01l04.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l04-play",
        promptKey: "content.u01l04.play.prompt",
        answer: 72000,
        choices: [
          70000,
          73000,
          72000
        ]
      }
    },
    rememberKey: "content.u01l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01l04.check.hint",
      strongHintKey: "content.u01l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01l04-check",
        promptKey: "content.u01l04.check.prompt",
        answer: 600000
      }
    }
  }
};

export const UNIT_01_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01eval.q1.hint",
      strongHintKey: "content.u01eval.q1.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01eval-q1",
        promptKey: "content.u01eval.q1.prompt",
        answer: 80000
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u01eval.q2.hint",
      strongHintKey: "content.u01eval.q2.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u01eval-q2",
        promptKey: "content.u01eval.q2.prompt",
        choiceKeys: [
          "content.u01eval.q2.c0",
          "content.u01eval.q2.c1",
          "content.u01eval.q2.c2"
        ],
        answerIndex: 0
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.orderAscending",
      hintKey: "content.u01eval.q3.hint",
      strongHintKey: "content.u01eval.q3.strongHint",
      exercise: {
        kind: "number-order",
        id: "u01eval-q3",
        values: [
          100001,
          98999,
          99100
        ],
        direction: "ascending"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u01eval.q4.hint",
      strongHintKey: "content.u01eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u01eval-q4",
        promptKey: "content.u01eval.q4.prompt",
        answer: 600000
      }
    }
  ]
};
