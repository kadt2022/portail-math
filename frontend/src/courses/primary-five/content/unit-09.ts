import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 9 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_09_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U09-L01": {
    objectiveKey: "content.u09l01.objective",
    situationKey: "content.u09l01.situation",
    discoverKey: "content.u09l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u09l01.manipulate.instruction",
      hintKey: "content.u09l01.manipulate.hint",
      strongHintKey: "content.u09l01.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l01-manipulate",
        promptKey: "content.u09l01.manipulate.prompt",
        choiceKeys: [
          "content.u09l01.manipulate.c0",
          "content.u09l01.manipulate.c1",
          "content.u09l01.manipulate.c2"
        ],
        answerIndex: 2,
        visual: {
          kind: "shape",
          shape: "cuboid"
        }
      }
    },
    exampleMethodKey: "content.u09l01.example.steps",
    examplePromptKeys: [
      "content.u09l01.example.easy",
      "content.u09l01.example.medium",
      "content.u09l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l01.practice.hint",
      strongHintKey: "content.u09l01.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l01-practice",
        promptKey: "content.u09l01.practice.prompt",
        answer: 6,
        unitKey: "content.common.unit.faces"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l01.reflect.hint",
      strongHintKey: "content.u09l01.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l01-reflect",
        promptKey: "content.u09l01.reflect.prompt",
        answer: 1,
        unitKey: "content.common.unit.summits"
      }
    },
    play: {
      titleKey: "content.u09l01.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09l01.play.hint",
      strongHintKey: "content.u09l01.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l01-play",
        promptKey: "content.u09l01.play.prompt",
        choiceKeys: [
          "content.u09l01.play.c0",
          "content.u09l01.play.c1",
          "content.u09l01.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u09l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09l01.check.hint",
      strongHintKey: "content.u09l01.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l01-check",
        promptKey: "content.u09l01.check.prompt",
        choiceKeys: [
          "content.u09l01.check.c0",
          "content.u09l01.check.c1",
          "content.u09l01.check.c2"
        ],
        answerIndex: 0
      }
    }
  },
  "MATH-5P-U09-L02": {
    objectiveKey: "content.u09l02.objective",
    situationKey: "content.u09l02.situation",
    discoverKey: "content.u09l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u09l02.manipulate.instruction",
      hintKey: "content.u09l02.manipulate.hint",
      strongHintKey: "content.u09l02.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l02-manipulate",
        promptKey: "content.u09l02.manipulate.prompt",
        choiceKeys: [
          "content.u09l02.manipulate.c0",
          "content.u09l02.manipulate.c1",
          "content.u09l02.manipulate.c2"
        ],
        answerIndex: 1,
        visual: {
          kind: "shape",
          shape: "cube-net"
        }
      }
    },
    exampleMethodKey: "content.u09l02.example.steps",
    examplePromptKeys: [
      "content.u09l02.example.easy",
      "content.u09l02.example.medium",
      "content.u09l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l02.practice.hint",
      strongHintKey: "content.u09l02.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l02-practice",
        promptKey: "content.u09l02.practice.prompt",
        answer: 6,
        unitKey: "content.common.unit.shapeSquares"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09l02.reflect.hint",
      strongHintKey: "content.u09l02.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l02-reflect",
        promptKey: "content.u09l02.reflect.prompt",
        choiceKeys: [
          "content.u09l02.reflect.c0",
          "content.u09l02.reflect.c1",
          "content.u09l02.reflect.c2"
        ],
        answerIndex: 2
      }
    },
    play: {
      titleKey: "content.u09l02.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l02.play.hint",
      strongHintKey: "content.u09l02.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l02-play",
        promptKey: "content.u09l02.play.prompt",
        answer: 6,
        choices: [
          4,
          5,
          6
        ],
        unitKey: "content.common.unit.rectangles"
      }
    },
    rememberKey: "content.u09l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09l02.check.hint",
      strongHintKey: "content.u09l02.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l02-check",
        promptKey: "content.u09l02.check.prompt",
        choiceKeys: [
          "content.u09l02.check.c0",
          "content.u09l02.check.c1",
          "content.u09l02.check.c2"
        ],
        answerIndex: 1,
        visual: {
          kind: "shape",
          shape: "broken-net"
        }
      }
    }
  },
  "MATH-5P-U09-L03": {
    objectiveKey: "content.u09l03.objective",
    situationKey: "content.u09l03.situation",
    discoverKey: "content.u09l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u09l03.manipulate.instruction",
      hintKey: "content.u09l03.manipulate.hint",
      strongHintKey: "content.u09l03.manipulate.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l03-manipulate",
        promptKey: "content.u09l03.manipulate.prompt",
        answer: 12,
        unitKey: "content.common.unit.cubes"
      }
    },
    exampleMethodKey: "content.u09l03.example.steps",
    examplePromptKeys: [
      "content.u09l03.example.easy",
      "content.u09l03.example.medium",
      "content.u09l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l03.practice.hint",
      strongHintKey: "content.u09l03.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l03-practice",
        promptKey: "content.u09l03.practice.prompt",
        answer: 30,
        unitKey: "content.common.unit.cubes"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l03.reflect.hint",
      strongHintKey: "content.u09l03.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l03-reflect",
        promptKey: "content.u09l03.reflect.prompt",
        answer: 3,
        unitKey: "content.common.unit.layers"
      }
    },
    play: {
      titleKey: "content.u09l03.play.title",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l03.play.hint",
      strongHintKey: "content.u09l03.play.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l03-play",
        promptKey: "content.u09l03.play.prompt",
        answer: 72,
        unitKey: "content.common.unit.cubes"
      }
    },
    rememberKey: "content.u09l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09l03.check.hint",
      strongHintKey: "content.u09l03.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09l03-check",
        promptKey: "content.u09l03.check.prompt",
        answer: 64,
        unitKey: "content.common.unit.cubes"
      }
    }
  },
  "MATH-5P-U09-L04": {
    objectiveKey: "content.u09l04.objective",
    situationKey: "content.u09l04.situation",
    discoverKey: "content.u09l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u09l04.manipulate.instruction",
      hintKey: "content.u09l04.manipulate.hint",
      strongHintKey: "content.u09l04.manipulate.strongHint",
      exercise: {
        kind: "grid-route",
        id: "u09l04-manipulate",
        columns: 8,
        rows: 7,
        start: [
          2,
          3
        ],
        target: [
          7,
          5
        ]
      }
    },
    exampleMethodKey: "content.u09l04.example.steps",
    examplePromptKeys: [
      "content.u09l04.example.easy",
      "content.u09l04.example.medium",
      "content.u09l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09l04.practice.hint",
      strongHintKey: "content.u09l04.practice.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l04-practice",
        promptKey: "content.u09l04.practice.prompt",
        choiceKeys: [
          "content.u09l04.practice.c0",
          "content.u09l04.practice.c1",
          "content.u09l04.practice.c2"
        ],
        answerIndex: 2
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09l04.reflect.hint",
      strongHintKey: "content.u09l04.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l04-reflect",
        promptKey: "content.u09l04.reflect.prompt",
        choiceKeys: [
          "content.u09l04.reflect.c0",
          "content.u09l04.reflect.c1",
          "content.u09l04.reflect.c2"
        ],
        answerIndex: 0
      }
    },
    play: {
      titleKey: "content.u09l04.play.title",
      instructionKey: "content.common.instruction.grid",
      hintKey: "content.u09l04.play.hint",
      strongHintKey: "content.u09l04.play.strongHint",
      exercise: {
        kind: "grid-route",
        id: "u09l04-play",
        columns: 7,
        rows: 6,
        start: [
          0,
          0
        ],
        target: [
          5,
          4
        ],
        obstacles: [
          [
            2,
            0
          ],
          [
            2,
            1
          ],
          [
            2,
            2
          ],
          [
            4,
            4
          ],
          [
            4,
            3
          ]
        ]
      }
    },
    rememberKey: "content.u09l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09l04.check.hint",
      strongHintKey: "content.u09l04.check.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09l04-check",
        promptKey: "content.u09l04.check.prompt",
        choiceKeys: [
          "content.u09l04.check.c0",
          "content.u09l04.check.c1",
          "content.u09l04.check.c2"
        ],
        answerIndex: 1
      }
    }
  }
};

export const UNIT_09_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09eval.q1.hint",
      strongHintKey: "content.u09eval.q1.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09eval-q1",
        promptKey: "content.u09eval.q1.prompt",
        choiceKeys: [
          "content.u09eval.q1.c0",
          "content.u09eval.q1.c1",
          "content.u09eval.q1.c2"
        ],
        answerIndex: 1
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09eval.q2.hint",
      strongHintKey: "content.u09eval.q2.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09eval-q2",
        promptKey: "content.u09eval.q2.prompt",
        choiceKeys: [
          "content.u09eval.q2.c0",
          "content.u09eval.q2.c1",
          "content.u09eval.q2.c2"
        ],
        answerIndex: 0
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u09eval.q3.hint",
      strongHintKey: "content.u09eval.q3.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u09eval-q3",
        promptKey: "content.u09eval.q3.prompt",
        answer: 64,
        unitKey: "content.common.unit.cubes"
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u09eval.q4.hint",
      strongHintKey: "content.u09eval.q4.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u09eval-q4",
        promptKey: "content.u09eval.q4.prompt",
        choiceKeys: [
          "content.u09eval.q4.c0",
          "content.u09eval.q4.c1",
          "content.u09eval.q4.c2"
        ],
        answerIndex: 2
      }
    }
  ]
};
