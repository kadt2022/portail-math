import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 7 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_07_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U07-L01": {
    objectiveKey: "content.u07l01.objective",
    situationKey: "content.u07l01.situation",
    discoverKey: "content.u07l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u07l01.manipulate.instruction",
      hintKey: "content.u07l01.manipulate.hint",
      strongHintKey: "content.u07l01.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l01-manipulate",
        promptKey: "content.u07l01.manipulate.prompt",
        answer: 3250,
        unitKey: "content.common.unit.m"
      }
    },
    exampleMethodKey: "content.u07l01.example.steps",
    examplePromptKeys: [
      "content.u07l01.example.easy",
      "content.u07l01.example.medium",
      "content.u07l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07l01.practice.hint",
      strongHintKey: "content.u07l01.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l01-practice",
        promptKey: "content.u07l01.practice.prompt",
        answer: 4500,
        unitKey: "content.common.unit.m"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07l01.reflect.hint",
      strongHintKey: "content.u07l01.reflect.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l01-reflect",
        promptKey: "content.u07l01.reflect.prompt",
        fields: [
          {
            unitKey: "content.common.unit.km",
            answer: 7
          },
          {
            unitKey: "content.common.unit.m",
            answer: 250
          }
        ]
      }
    },
    play: {
      titleKey: "content.u07l01.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u07l01.play.hint",
      strongHintKey: "content.u07l01.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u07l01-play",
        promptKey: "content.u07l01.play.prompt",
        choiceKeys: [
          "content.u07l01.play.c0",
          "content.u07l01.play.c1",
          "content.u07l01.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u07l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07l01.check.hint",
      strongHintKey: "content.u07l01.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l01-check",
        promptKey: "content.u07l01.check.prompt",
        answer: 235,
        unitKey: "content.common.unit.cm"
      }
    }
  },
  "MATH-5P-U07-L02": {
    objectiveKey: "content.u07l02.objective",
    situationKey: "content.u07l02.situation",
    discoverKey: "content.u07l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u07l02.manipulate.instruction",
      hintKey: "content.u07l02.manipulate.hint",
      strongHintKey: "content.u07l02.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l02-manipulate",
        promptKey: "content.u07l02.manipulate.prompt",
        answer: 2750,
        unitKey: "content.common.unit.g"
      }
    },
    exampleMethodKey: "content.u07l02.example.steps",
    examplePromptKeys: [
      "content.u07l02.example.easy",
      "content.u07l02.example.medium",
      "content.u07l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07l02.practice.hint",
      strongHintKey: "content.u07l02.practice.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l02-practice",
        promptKey: "content.u07l02.practice.prompt",
        fields: [
          {
            unitKey: "content.common.unit.kg",
            answer: 6
          },
          {
            unitKey: "content.common.unit.g",
            answer: 500
          }
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07l02.reflect.hint",
      strongHintKey: "content.u07l02.reflect.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l02-reflect",
        promptKey: "content.u07l02.reflect.prompt",
        fields: [
          {
            unitKey: "content.common.unit.l",
            answer: 3
          },
          {
            unitKey: "content.common.unit.ml",
            answer: 250
          }
        ]
      }
    },
    play: {
      titleKey: "content.u07l02.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07l02.play.hint",
      strongHintKey: "content.u07l02.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l02-play",
        promptKey: "content.u07l02.play.prompt",
        answer: 1250,
        unitKey: "content.common.unit.ml"
      }
    },
    rememberKey: "content.u07l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07l02.check.hint",
      strongHintKey: "content.u07l02.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l02-check",
        promptKey: "content.u07l02.check.prompt",
        answer: 3500,
        unitKey: "content.common.unit.ml"
      }
    }
  },
  "MATH-5P-U07-L03": {
    objectiveKey: "content.u07l03.objective",
    situationKey: "content.u07l03.situation",
    discoverKey: "content.u07l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u07l03.manipulate.instruction",
      hintKey: "content.u07l03.manipulate.hint",
      strongHintKey: "content.u07l03.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l03-manipulate",
        promptKey: "content.u07l03.manipulate.prompt",
        answer: 13,
        unitKey: "content.common.unit.min"
      }
    },
    exampleMethodKey: "content.u07l03.example.steps",
    examplePromptKeys: [
      "content.u07l03.example.easy",
      "content.u07l03.example.medium",
      "content.u07l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07l03.practice.hint",
      strongHintKey: "content.u07l03.practice.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l03-practice",
        promptKey: "content.u07l03.practice.prompt",
        fields: [
          {
            unitKey: "content.common.unit.h",
            answer: 2
          },
          {
            unitKey: "content.common.unit.min",
            answer: 35
          }
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07l03.reflect.hint",
      strongHintKey: "content.u07l03.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l03-reflect",
        promptKey: "content.u07l03.reflect.prompt",
        answer: 200,
        unitKey: "content.common.unit.min"
      }
    },
    play: {
      titleKey: "content.u07l03.play.title",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07l03.play.hint",
      strongHintKey: "content.u07l03.play.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l03-play",
        promptKey: "content.u07l03.play.prompt",
        fields: [
          {
            unitKey: "content.common.unit.h",
            answer: 11
          },
          {
            unitKey: "content.common.unit.min",
            answer: 0
          }
        ]
      }
    },
    rememberKey: "content.u07l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07l03.check.hint",
      strongHintKey: "content.u07l03.check.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l03-check",
        promptKey: "content.u07l03.check.prompt",
        fields: [
          {
            unitKey: "content.common.unit.h",
            answer: 11
          },
          {
            unitKey: "content.common.unit.min",
            answer: 25
          }
        ]
      }
    }
  },
  "MATH-5P-U07-L04": {
    objectiveKey: "content.u07l04.objective",
    situationKey: "content.u07l04.situation",
    discoverKey: "content.u07l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u07l04.manipulate.instruction",
      hintKey: "content.u07l04.manipulate.hint",
      strongHintKey: "content.u07l04.manipulate.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l04-manipulate",
        promptKey: "content.u07l04.manipulate.prompt",
        fields: [
          {
            unitKey: "content.common.unit.km",
            answer: 6
          },
          {
            unitKey: "content.common.unit.m",
            answer: 325
          }
        ]
      }
    },
    exampleMethodKey: "content.u07l04.example.steps",
    examplePromptKeys: [
      "content.u07l04.example.easy",
      "content.u07l04.example.medium",
      "content.u07l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07l04.practice.hint",
      strongHintKey: "content.u07l04.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l04-practice",
        promptKey: "content.u07l04.practice.prompt",
        answer: 1.6,
        unitKey: "content.common.unit.kg"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07l04.reflect.hint",
      strongHintKey: "content.u07l04.reflect.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07l04-reflect",
        promptKey: "content.u07l04.reflect.prompt",
        fields: [
          {
            unitKey: "content.common.unit.h",
            answer: 2
          },
          {
            unitKey: "content.common.unit.min",
            answer: 40
          }
        ]
      }
    },
    play: {
      titleKey: "content.u07l04.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u07l04.play.hint",
      strongHintKey: "content.u07l04.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u07l04-play",
        promptKey: "content.u07l04.play.prompt",
        choiceKeys: [
          "content.u07l04.play.c0",
          "content.u07l04.play.c1",
          "content.u07l04.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u07l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07l04.check.hint",
      strongHintKey: "content.u07l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07l04-check",
        promptKey: "content.u07l04.check.prompt",
        answer: 16,
        unitKey: "content.common.unit.bottles"
      }
    }
  }
};

export const UNIT_07_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07eval.q1.hint",
      strongHintKey: "content.u07eval.q1.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07eval-q1",
        promptKey: "content.u07eval.q1.prompt",
        answer: 235,
        unitKey: "content.common.unit.cm"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07eval.q2.hint",
      strongHintKey: "content.u07eval.q2.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07eval-q2",
        promptKey: "content.u07eval.q2.prompt",
        answer: 3500,
        unitKey: "content.common.unit.ml"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.measure",
      hintKey: "content.u07eval.q3.hint",
      strongHintKey: "content.u07eval.q3.strongHint",
      exercise: {
        kind: "measure-question",
        id: "u07eval-q3",
        promptKey: "content.u07eval.q3.prompt",
        fields: [
          {
            unitKey: "content.common.unit.h",
            answer: 11
          },
          {
            unitKey: "content.common.unit.min",
            answer: 25
          }
        ]
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u07eval.q4.hint",
      strongHintKey: "content.u07eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u07eval-q4",
        promptKey: "content.u07eval.q4.prompt",
        answer: 16,
        unitKey: "content.common.unit.bottles"
      }
    }
  ]
};
