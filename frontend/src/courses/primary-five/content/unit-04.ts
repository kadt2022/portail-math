import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 4 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_04_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U04-L01": {
    objectiveKey: "content.u04l01.objective",
    situationKey: "content.u04l01.situation",
    discoverKey: "content.u04l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u04l01.manipulate.instruction",
      hintKey: "content.u04l01.manipulate.hint",
      strongHintKey: "content.u04l01.manipulate.strongHint",
      exercise: {
        kind: "fraction-shade",
        id: "u04l01-manipulate",
        parts: 8,
        shaded: 6,
        hideTarget: true
      }
    },
    exampleMethodKey: "content.u04l01.example.steps",
    examplePromptKeys: [
      "content.u04l01.example.easy",
      "content.u04l01.example.medium",
      "content.u04l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u04l01.practice.hint",
      strongHintKey: "content.u04l01.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04l01-practice",
        promptKey: "content.u04l01.practice.prompt",
        answer: 6
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l01.reflect.hint",
      strongHintKey: "content.u04l01.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l01-reflect",
        promptKey: "content.u04l01.reflect.prompt",
        choiceKeys: [
          "content.u04l01.reflect.c0",
          "content.u04l01.reflect.c1",
          "content.u04l01.reflect.c2"
        ],
        answerIndex: 0
      }
    },
    play: {
      titleKey: "content.u04l01.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l01.play.hint",
      strongHintKey: "content.u04l01.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l01-play",
        promptKey: "content.u04l01.play.prompt",
        choiceKeys: [
          "content.u04l01.play.c0",
          "content.u04l01.play.c1",
          "content.u04l01.play.c2"
        ],
        answerIndex: 2,
        visual: {
          kind: "fraction-bars",
          bars: [
            {
              parts: 2,
              shaded: 1
            },
            {
              parts: 8,
              shaded: 4
            }
          ]
        }
      }
    },
    rememberKey: "content.u04l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l01.check.hint",
      strongHintKey: "content.u04l01.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l01-check",
        promptKey: "content.u04l01.check.prompt",
        choiceKeys: [
          "content.u04l01.check.c0",
          "content.u04l01.check.c1",
          "content.u04l01.check.c2"
        ],
        answerIndex: 1
      }
    }
  },
  "MATH-5P-U04-L02": {
    objectiveKey: "content.u04l02.objective",
    situationKey: "content.u04l02.situation",
    discoverKey: "content.u04l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u04l02.manipulate.instruction",
      hintKey: "content.u04l02.manipulate.hint",
      strongHintKey: "content.u04l02.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l02-manipulate",
        promptKey: "content.u04l02.manipulate.prompt",
        choiceKeys: [
          "content.u04l02.manipulate.c0",
          "content.u04l02.manipulate.c1",
          "content.u04l02.manipulate.c2"
        ],
        answerIndex: 2,
        visual: {
          kind: "fraction-bars",
          bars: [
            {
              parts: 3,
              shaded: 2
            },
            {
              parts: 4,
              shaded: 3
            }
          ]
        }
      }
    },
    exampleMethodKey: "content.u04l02.example.steps",
    examplePromptKeys: [
      "content.u04l02.example.easy",
      "content.u04l02.example.medium",
      "content.u04l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l02.practice.hint",
      strongHintKey: "content.u04l02.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l02-practice",
        promptKey: "content.u04l02.practice.prompt",
        choiceKeys: [
          "content.u04l02.practice.c0",
          "content.u04l02.practice.c1",
          "content.u04l02.practice.c2"
        ],
        answerIndex: 1
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l02.reflect.hint",
      strongHintKey: "content.u04l02.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l02-reflect",
        promptKey: "content.u04l02.reflect.prompt",
        choiceKeys: [
          "content.u04l02.reflect.c0",
          "content.u04l02.reflect.c1",
          "content.u04l02.reflect.c2"
        ],
        answerIndex: 1
      }
    },
    play: {
      titleKey: "content.u04l02.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l02.play.hint",
      strongHintKey: "content.u04l02.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l02-play",
        promptKey: "content.u04l02.play.prompt",
        choiceKeys: [
          "content.u04l02.play.c0",
          "content.u04l02.play.c1",
          "content.u04l02.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u04l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l02.check.hint",
      strongHintKey: "content.u04l02.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l02-check",
        promptKey: "content.u04l02.check.prompt",
        choiceKeys: [
          "content.u04l02.check.c0",
          "content.u04l02.check.c1",
          "content.u04l02.check.c2"
        ],
        answerIndex: 2
      }
    }
  },
  "MATH-5P-U04-L03": {
    objectiveKey: "content.u04l03.objective",
    situationKey: "content.u04l03.situation",
    discoverKey: "content.u04l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u04l03.manipulate.instruction",
      hintKey: "content.u04l03.manipulate.hint",
      strongHintKey: "content.u04l03.manipulate.strongHint",
      exercise: {
        kind: "fraction-shade",
        id: "u04l03-manipulate",
        parts: 10,
        shaded: 7,
        hideTarget: true
      }
    },
    exampleMethodKey: "content.u04l03.example.steps",
    examplePromptKeys: [
      "content.u04l03.example.easy",
      "content.u04l03.example.medium",
      "content.u04l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l03.practice.hint",
      strongHintKey: "content.u04l03.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l03-practice",
        promptKey: "content.u04l03.practice.prompt",
        choiceKeys: [
          "content.u04l03.practice.c0",
          "content.u04l03.practice.c1",
          "content.u04l03.practice.c2"
        ],
        answerIndex: 1
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u04l03.reflect.hint",
      strongHintKey: "content.u04l03.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04l03-reflect",
        promptKey: "content.u04l03.reflect.prompt",
        answer: 4
      }
    },
    play: {
      titleKey: "content.u04l03.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l03.play.hint",
      strongHintKey: "content.u04l03.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l03-play",
        promptKey: "content.u04l03.play.prompt",
        choiceKeys: [
          "content.u04l03.play.c0",
          "content.u04l03.play.c1",
          "content.u04l03.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u04l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04l03.check.hint",
      strongHintKey: "content.u04l03.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04l03-check",
        promptKey: "content.u04l03.check.prompt",
        choiceKeys: [
          "content.u04l03.check.c0",
          "content.u04l03.check.c1",
          "content.u04l03.check.c2"
        ],
        answerIndex: 2
      }
    }
  },
  "MATH-5P-U04-L04": {
    objectiveKey: "content.u04l04.objective",
    situationKey: "content.u04l04.situation",
    discoverKey: "content.u04l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u04l04.manipulate.instruction",
      hintKey: "content.u04l04.manipulate.hint",
      strongHintKey: "content.u04l04.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04l04-manipulate",
        promptKey: "content.u04l04.manipulate.prompt",
        answer: 8
      }
    },
    exampleMethodKey: "content.u04l04.example.steps",
    examplePromptKeys: [
      "content.u04l04.example.easy",
      "content.u04l04.example.medium",
      "content.u04l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u04l04.practice.hint",
      strongHintKey: "content.u04l04.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04l04-practice",
        promptKey: "content.u04l04.practice.prompt",
        answer: 15
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u04l04.reflect.hint",
      strongHintKey: "content.u04l04.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04l04-reflect",
        promptKey: "content.u04l04.reflect.prompt",
        answer: 48
      }
    },
    play: {
      titleKey: "content.u04l04.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u04l04.play.hint",
      strongHintKey: "content.u04l04.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04l04-play",
        promptKey: "content.u04l04.play.prompt",
        answer: 6000,
        unitKey: "content.common.unit.fc"
      }
    },
    rememberKey: "content.u04l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u04l04.check.hint",
      strongHintKey: "content.u04l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04l04-check",
        promptKey: "content.u04l04.check.prompt",
        answer: 30
      }
    }
  }
};

export const UNIT_04_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04eval.q1.hint",
      strongHintKey: "content.u04eval.q1.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04eval-q1",
        promptKey: "content.u04eval.q1.prompt",
        choiceKeys: [
          "content.u04eval.q1.c0",
          "content.u04eval.q1.c1",
          "content.u04eval.q1.c2"
        ],
        answerIndex: 0
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04eval.q2.hint",
      strongHintKey: "content.u04eval.q2.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04eval-q2",
        promptKey: "content.u04eval.q2.prompt",
        choiceKeys: [
          "content.u04eval.q2.c0",
          "content.u04eval.q2.c1",
          "content.u04eval.q2.c2"
        ],
        answerIndex: 0
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u04eval.q3.hint",
      strongHintKey: "content.u04eval.q3.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u04eval-q3",
        promptKey: "content.u04eval.q3.prompt",
        choiceKeys: [
          "content.u04eval.q3.c0",
          "content.u04eval.q3.c1",
          "content.u04eval.q3.c2"
        ],
        answerIndex: 1
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u04eval.q4.hint",
      strongHintKey: "content.u04eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u04eval-q4",
        promptKey: "content.u04eval.q4.prompt",
        answer: 30
      }
    }
  ]
};
