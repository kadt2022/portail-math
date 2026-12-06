import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 6 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_06_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U06-L01": {
    objectiveKey: "content.u06l01.objective",
    situationKey: "content.u06l01.situation",
    discoverKey: "content.u06l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u06l01.manipulate.instruction",
      hintKey: "content.u06l01.manipulate.hint",
      strongHintKey: "content.u06l01.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l01-manipulate",
        promptKey: "content.u06l01.manipulate.prompt",
        answer: 1500,
        choices: [
          13500,
          1500,
          4497
        ],
        unitKey: "content.common.unit.fc"
      }
    },
    exampleMethodKey: "content.u06l01.example.steps",
    examplePromptKeys: [
      "content.u06l01.example.easy",
      "content.u06l01.example.medium",
      "content.u06l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l01.practice.hint",
      strongHintKey: "content.u06l01.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l01-practice",
        promptKey: "content.u06l01.practice.prompt",
        answer: 1200,
        unitKey: "content.common.unit.fc"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l01.reflect.hint",
      strongHintKey: "content.u06l01.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l01-reflect",
        promptKey: "content.u06l01.reflect.prompt",
        answer: 8000,
        unitKey: "content.common.unit.fc"
      }
    },
    play: {
      titleKey: "content.u06l01.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l01.play.hint",
      strongHintKey: "content.u06l01.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l01-play",
        promptKey: "content.u06l01.play.prompt",
        answer: 17500,
        unitKey: "content.common.unit.fc"
      }
    },
    rememberKey: "content.u06l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l01.check.hint",
      strongHintKey: "content.u06l01.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l01-check",
        promptKey: "content.u06l01.check.prompt",
        answer: 6000,
        unitKey: "content.common.unit.fc"
      }
    }
  },
  "MATH-5P-U06-L02": {
    objectiveKey: "content.u06l02.objective",
    situationKey: "content.u06l02.situation",
    discoverKey: "content.u06l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u06l02.manipulate.instruction",
      hintKey: "content.u06l02.manipulate.hint",
      strongHintKey: "content.u06l02.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l02-manipulate",
        promptKey: "content.u06l02.manipulate.prompt",
        answer: 24,
        unitKey: "content.common.unit.portions",
        visual: {
          kind: "table",
          headerKeys: [
            "content.u06l02.manipulate.th0",
            "content.u06l02.manipulate.th1"
          ],
          rows: [
            [
              2,
              8
            ],
            [
              4,
              16
            ]
          ]
        }
      }
    },
    exampleMethodKey: "content.u06l02.example.steps",
    examplePromptKeys: [
      "content.u06l02.example.easy",
      "content.u06l02.example.medium",
      "content.u06l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l02.practice.hint",
      strongHintKey: "content.u06l02.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l02-practice",
        promptKey: "content.u06l02.practice.prompt",
        answer: 30,
        unitKey: "content.common.unit.fruits"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l02.reflect.hint",
      strongHintKey: "content.u06l02.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l02-reflect",
        promptKey: "content.u06l02.reflect.prompt",
        answer: 21
      }
    },
    play: {
      titleKey: "content.u06l02.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u06l02.play.hint",
      strongHintKey: "content.u06l02.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u06l02-play",
        promptKey: "content.u06l02.play.prompt",
        choiceKeys: [
          "content.u06l02.play.c0",
          "content.u06l02.play.c1",
          "content.u06l02.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u06l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l02.check.hint",
      strongHintKey: "content.u06l02.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l02-check",
        promptKey: "content.u06l02.check.prompt",
        answer: 15000,
        unitKey: "content.common.unit.fc"
      }
    }
  },
  "MATH-5P-U06-L03": {
    objectiveKey: "content.u06l03.objective",
    situationKey: "content.u06l03.situation",
    discoverKey: "content.u06l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u06l03.manipulate.instruction",
      hintKey: "content.u06l03.manipulate.hint",
      strongHintKey: "content.u06l03.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l03-manipulate",
        promptKey: "content.u06l03.manipulate.prompt",
        answer: 30000,
        unitKey: "content.common.unit.fc"
      }
    },
    exampleMethodKey: "content.u06l03.example.steps",
    examplePromptKeys: [
      "content.u06l03.example.easy",
      "content.u06l03.example.medium",
      "content.u06l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l03.practice.hint",
      strongHintKey: "content.u06l03.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l03-practice",
        promptKey: "content.u06l03.practice.prompt",
        answer: 6250,
        unitKey: "content.common.unit.fc"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u06l03.reflect.hint",
      strongHintKey: "content.u06l03.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u06l03-reflect",
        promptKey: "content.u06l03.reflect.prompt",
        choiceKeys: [
          "content.u06l03.reflect.c0",
          "content.u06l03.reflect.c1",
          "content.u06l03.reflect.c2"
        ],
        answerIndex: 2
      }
    },
    play: {
      titleKey: "content.u06l03.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u06l03.play.hint",
      strongHintKey: "content.u06l03.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u06l03-play",
        promptKey: "content.u06l03.play.prompt",
        choiceKeys: [
          "content.u06l03.play.c0",
          "content.u06l03.play.c1",
          "content.u06l03.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u06l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u06l03.check.hint",
      strongHintKey: "content.u06l03.check.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u06l03-check",
        promptKey: "content.u06l03.check.prompt",
        fields: [
          {
            unitKey: "content.common.unit.spent",
            answer: 25600
          },
          {
            unitKey: "content.common.unit.left",
            answer: 4400
          }
        ]
      }
    }
  },
  "MATH-5P-U06-L04": {
    objectiveKey: "content.u06l04.objective",
    situationKey: "content.u06l04.situation",
    discoverKey: "content.u06l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u06l04.manipulate.instruction",
      hintKey: "content.u06l04.manipulate.hint",
      strongHintKey: "content.u06l04.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l04-manipulate",
        promptKey: "content.u06l04.manipulate.prompt",
        answer: 15,
        unitKey: "content.common.unit.m"
      }
    },
    exampleMethodKey: "content.u06l04.example.steps",
    examplePromptKeys: [
      "content.u06l04.example.easy",
      "content.u06l04.example.medium",
      "content.u06l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l04.practice.hint",
      strongHintKey: "content.u06l04.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l04-practice",
        promptKey: "content.u06l04.practice.prompt",
        answer: 60,
        unitKey: "content.common.unit.m"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u06l04.reflect.hint",
      strongHintKey: "content.u06l04.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u06l04-reflect",
        promptKey: "content.u06l04.reflect.prompt",
        choiceKeys: [
          "content.u06l04.reflect.c0",
          "content.u06l04.reflect.c1",
          "content.u06l04.reflect.c2"
        ],
        answerIndex: 1
      }
    },
    play: {
      titleKey: "content.u06l04.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l04.play.hint",
      strongHintKey: "content.u06l04.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l04-play",
        promptKey: "content.u06l04.play.prompt",
        answer: 5,
        unitKey: "content.common.unit.cm"
      }
    },
    rememberKey: "content.u06l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06l04.check.hint",
      strongHintKey: "content.u06l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06l04-check",
        promptKey: "content.u06l04.check.prompt",
        answer: 8,
        unitKey: "content.common.unit.cm"
      }
    }
  }
};

export const UNIT_06_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06eval.q1.hint",
      strongHintKey: "content.u06eval.q1.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06eval-q1",
        promptKey: "content.u06eval.q1.prompt",
        answer: 6000,
        unitKey: "content.common.unit.fc"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06eval.q2.hint",
      strongHintKey: "content.u06eval.q2.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06eval-q2",
        promptKey: "content.u06eval.q2.prompt",
        answer: 15000,
        unitKey: "content.common.unit.fc"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u06eval.q3.hint",
      strongHintKey: "content.u06eval.q3.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u06eval-q3",
        promptKey: "content.u06eval.q3.prompt",
        fields: [
          {
            unitKey: "content.common.unit.spent",
            answer: 25600
          },
          {
            unitKey: "content.common.unit.left",
            answer: 4400
          }
        ]
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u06eval.q4.hint",
      strongHintKey: "content.u06eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u06eval-q4",
        promptKey: "content.u06eval.q4.prompt",
        answer: 8,
        unitKey: "content.common.unit.cm"
      }
    }
  ]
};
