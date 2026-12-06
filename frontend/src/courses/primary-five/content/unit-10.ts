import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 10 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_10_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U10-L01": {
    objectiveKey: "content.u10l01.objective",
    situationKey: "content.u10l01.situation",
    discoverKey: "content.u10l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u10l01.manipulate.instruction",
      hintKey: "content.u10l01.manipulate.hint",
      strongHintKey: "content.u10l01.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l01-manipulate",
        promptKey: "content.u10l01.manipulate.prompt",
        answer: 45,
        visual: {
          kind: "bar-chart",
          labelKeys: [
            "content.u10l01.manipulate.bar0",
            "content.u10l01.manipulate.bar1",
            "content.u10l01.manipulate.bar2"
          ],
          values: [
            35,
            20,
            45
          ],
          unitValue: 5
        }
      }
    },
    exampleMethodKey: "content.u10l01.example.steps",
    examplePromptKeys: [
      "content.u10l01.example.easy",
      "content.u10l01.example.medium",
      "content.u10l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l01.practice.hint",
      strongHintKey: "content.u10l01.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l01-practice",
        promptKey: "content.u10l01.practice.prompt",
        answer: 120
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u10l01.reflect.hint",
      strongHintKey: "content.u10l01.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u10l01-reflect",
        promptKey: "content.u10l01.reflect.prompt",
        choiceKeys: [
          "content.u10l01.reflect.c0",
          "content.u10l01.reflect.c1",
          "content.u10l01.reflect.c2"
        ],
        answerIndex: 0
      }
    },
    play: {
      titleKey: "content.u10l01.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l01.play.hint",
      strongHintKey: "content.u10l01.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l01-play",
        promptKey: "content.u10l01.play.prompt",
        answer: 7,
        unitKey: "content.common.unit.squares"
      }
    },
    rememberKey: "content.u10l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l01.check.hint",
      strongHintKey: "content.u10l01.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l01-check",
        promptKey: "content.u10l01.check.prompt",
        answer: 100
      }
    }
  },
  "MATH-5P-U10-L02": {
    objectiveKey: "content.u10l02.objective",
    situationKey: "content.u10l02.situation",
    discoverKey: "content.u10l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u10l02.manipulate.instruction",
      hintKey: "content.u10l02.manipulate.hint",
      strongHintKey: "content.u10l02.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l02-manipulate",
        promptKey: "content.u10l02.manipulate.prompt",
        answer: 60,
        unitKey: "content.common.unit.points"
      }
    },
    exampleMethodKey: "content.u10l02.example.steps",
    examplePromptKeys: [
      "content.u10l02.example.easy",
      "content.u10l02.example.medium",
      "content.u10l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l02.practice.hint",
      strongHintKey: "content.u10l02.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l02-practice",
        promptKey: "content.u10l02.practice.prompt",
        answer: 10
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u10l02.reflect.hint",
      strongHintKey: "content.u10l02.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u10l02-reflect",
        promptKey: "content.u10l02.reflect.prompt",
        choiceKeys: [
          "content.u10l02.reflect.c0",
          "content.u10l02.reflect.c1",
          "content.u10l02.reflect.c2"
        ],
        answerIndex: 1
      }
    },
    play: {
      titleKey: "content.u10l02.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l02.play.hint",
      strongHintKey: "content.u10l02.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l02-play",
        promptKey: "content.u10l02.play.prompt",
        answer: 9,
        unitKey: "content.common.unit.marbles"
      }
    },
    rememberKey: "content.u10l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l02.check.hint",
      strongHintKey: "content.u10l02.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l02-check",
        promptKey: "content.u10l02.check.prompt",
        answer: 15
      }
    }
  },
  "MATH-5P-U10-L03": {
    objectiveKey: "content.u10l03.objective",
    situationKey: "content.u10l03.situation",
    discoverKey: "content.u10l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u10l03.manipulate.instruction",
      hintKey: "content.u10l03.manipulate.hint",
      strongHintKey: "content.u10l03.manipulate.strongHint",
      exercise: {
        kind: "step-order",
        id: "u10l03-manipulate",
        stepKeys: [
          "content.u10l03.manipulate.s0",
          "content.u10l03.manipulate.s1",
          "content.u10l03.manipulate.s2"
        ]
      }
    },
    exampleMethodKey: "content.u10l03.example.steps",
    examplePromptKeys: [
      "content.u10l03.example.easy",
      "content.u10l03.example.medium",
      "content.u10l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l03.practice.hint",
      strongHintKey: "content.u10l03.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l03-practice",
        promptKey: "content.u10l03.practice.prompt",
        answer: 755,
        unitKey: "content.common.unit.objects"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u10l03.reflect.hint",
      strongHintKey: "content.u10l03.reflect.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u10l03-reflect",
        promptKey: "content.u10l03.reflect.prompt",
        fields: [
          {
            unitKey: "content.common.unit.spent",
            answer: 66000
          },
          {
            unitKey: "content.common.unit.left",
            answer: 14000
          }
        ]
      }
    },
    play: {
      titleKey: "content.u10l03.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l03.play.hint",
      strongHintKey: "content.u10l03.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l03-play",
        promptKey: "content.u10l03.play.prompt",
        answer: 250,
        unitKey: "content.common.unit.kg"
      }
    },
    rememberKey: "content.u10l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l03.check.hint",
      strongHintKey: "content.u10l03.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l03-check",
        promptKey: "content.u10l03.check.prompt",
        answer: 375,
        unitKey: "content.common.unit.objects"
      }
    }
  },
  "MATH-5P-U10-L04": {
    objectiveKey: "content.u10l04.objective",
    situationKey: "content.u10l04.situation",
    discoverKey: "content.u10l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u10l04.manipulate.instruction",
      hintKey: "content.u10l04.manipulate.hint",
      strongHintKey: "content.u10l04.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u10l04-manipulate",
        promptKey: "content.u10l04.manipulate.prompt",
        choiceKeys: [
          "content.u10l04.manipulate.c0",
          "content.u10l04.manipulate.c1",
          "content.u10l04.manipulate.c2"
        ],
        answerIndex: 2
      }
    },
    exampleMethodKey: "content.u10l04.example.steps",
    examplePromptKeys: [
      "content.u10l04.example.easy",
      "content.u10l04.example.medium",
      "content.u10l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u10l04.practice.hint",
      strongHintKey: "content.u10l04.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u10l04-practice",
        promptKey: "content.u10l04.practice.prompt",
        choiceKeys: [
          "content.u10l04.practice.c0",
          "content.u10l04.practice.c1",
          "content.u10l04.practice.c2"
        ],
        answerIndex: 0
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10l04.reflect.hint",
      strongHintKey: "content.u10l04.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10l04-reflect",
        promptKey: "content.u10l04.reflect.prompt",
        answer: 12096
      }
    },
    play: {
      titleKey: "content.u10l04.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u10l04.play.hint",
      strongHintKey: "content.u10l04.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u10l04-play",
        promptKey: "content.u10l04.play.prompt",
        choiceKeys: [
          "content.u10l04.play.c0",
          "content.u10l04.play.c1",
          "content.u10l04.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u10l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u10l04.check.hint",
      strongHintKey: "content.u10l04.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u10l04-check",
        promptKey: "content.u10l04.check.prompt",
        choiceKeys: [
          "content.u10l04.check.c0",
          "content.u10l04.check.c1",
          "content.u10l04.check.c2"
        ],
        answerIndex: 0
      }
    }
  }
};

export const UNIT_10_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10eval.q1.hint",
      strongHintKey: "content.u10eval.q1.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10eval-q1",
        promptKey: "content.u10eval.q1.prompt",
        answer: 100
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10eval.q2.hint",
      strongHintKey: "content.u10eval.q2.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10eval-q2",
        promptKey: "content.u10eval.q2.prompt",
        answer: 15
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u10eval.q3.hint",
      strongHintKey: "content.u10eval.q3.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u10eval-q3",
        promptKey: "content.u10eval.q3.prompt",
        answer: 375,
        unitKey: "content.common.unit.objects"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u10eval.q4.hint",
      strongHintKey: "content.u10eval.q4.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u10eval-q4",
        promptKey: "content.u10eval.q4.prompt",
        choiceKeys: [
          "content.u10eval.q4.c0",
          "content.u10eval.q4.c1",
          "content.u10eval.q4.c2"
        ],
        answerIndex: 1
      }
    }
  ]
};
