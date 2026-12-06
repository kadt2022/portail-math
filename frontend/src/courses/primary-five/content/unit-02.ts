import type { EvaluationContent, LessonContent } from "./lesson-content";

// Unité 2 de la 5e primaire : quatre leçons et l'évaluation de l'unité.
// Plan de contenu et correspondance avec le livre : docs/recits/5e-primaire-parcours-complet.md.
// Les textes sont dans i18n/locales/*/primaryFive.json ; chaque réponse numérique est
// recalculée indépendamment par answers.test.ts (voir answer-checks.ts).
export const UNIT_02_LESSON_CONTENT: Record<string, LessonContent> = {
  "MATH-5P-U02-L01": {
    objectiveKey: "content.u02l01.objective",
    situationKey: "content.u02l01.situation",
    discoverKey: "content.u02l01.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u02l01.manipulate.instruction",
      hintKey: "content.u02l01.manipulate.hint",
      strongHintKey: "content.u02l01.manipulate.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u02l01-manipulate",
        promptKey: "content.u02l01.manipulate.prompt",
        choiceKeys: [
          "content.u02l01.manipulate.c0",
          "content.u02l01.manipulate.c1",
          "content.u02l01.manipulate.c2"
        ],
        answerIndex: 0
      }
    },
    exampleMethodKey: "content.u02l01.example.steps",
    examplePromptKeys: [
      "content.u02l01.example.easy",
      "content.u02l01.example.medium",
      "content.u02l01.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l01.practice.hint",
      strongHintKey: "content.u02l01.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l01-practice",
        promptKey: "content.u02l01.practice.prompt",
        answer: 5639
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l01.reflect.hint",
      strongHintKey: "content.u02l01.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l01-reflect",
        promptKey: "content.u02l01.reflect.prompt",
        answer: 1250
      }
    },
    play: {
      titleKey: "content.u02l01.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u02l01.play.hint",
      strongHintKey: "content.u02l01.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u02l01-play",
        promptKey: "content.u02l01.play.prompt",
        choiceKeys: [
          "content.u02l01.play.c0",
          "content.u02l01.play.c1",
          "content.u02l01.play.c2"
        ],
        answerIndex: 1
      }
    },
    rememberKey: "content.u02l01.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l01.check.hint",
      strongHintKey: "content.u02l01.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l01-check",
        promptKey: "content.u02l01.check.prompt",
        answer: 7260
      }
    }
  },
  "MATH-5P-U02-L02": {
    objectiveKey: "content.u02l02.objective",
    situationKey: "content.u02l02.situation",
    discoverKey: "content.u02l02.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u02l02.manipulate.instruction",
      hintKey: "content.u02l02.manipulate.hint",
      strongHintKey: "content.u02l02.manipulate.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u02l02-manipulate",
        operation: "+",
        operands: [
          48765,
          36890,
          7945
        ]
      }
    },
    exampleMethodKey: "content.u02l02.example.steps",
    examplePromptKeys: [
      "content.u02l02.example.easy",
      "content.u02l02.example.medium",
      "content.u02l02.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.u02l02.practice.hint",
      strongHintKey: "content.u02l02.practice.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u02l02-practice",
        operation: "+",
        operands: [
          67845,
          28967
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l02.reflect.hint",
      strongHintKey: "content.u02l02.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l02-reflect",
        promptKey: "content.u02l02.reflect.prompt",
        answer: 400925
      }
    },
    play: {
      titleKey: "content.u02l02.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u02l02.play.hint",
      strongHintKey: "content.u02l02.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u02l02-play",
        promptKey: "content.u02l02.play.prompt",
        choiceKeys: [
          "content.u02l02.play.c0",
          "content.u02l02.play.c1",
          "content.u02l02.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u02l02.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l02.check.hint",
      strongHintKey: "content.u02l02.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l02-check",
        promptKey: "content.u02l02.check.prompt",
        answer: 116290
      }
    }
  },
  "MATH-5P-U02-L03": {
    objectiveKey: "content.u02l03.objective",
    situationKey: "content.u02l03.situation",
    discoverKey: "content.u02l03.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u02l03.manipulate.instruction",
      hintKey: "content.u02l03.manipulate.hint",
      strongHintKey: "content.u02l03.manipulate.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u02l03-manipulate",
        operation: "-",
        operands: [
          100000,
          47856
        ]
      }
    },
    exampleMethodKey: "content.u02l03.example.steps",
    examplePromptKeys: [
      "content.u02l03.example.easy",
      "content.u02l03.example.medium",
      "content.u02l03.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.u02l03.practice.hint",
      strongHintKey: "content.u02l03.practice.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u02l03-practice",
        operation: "-",
        operands: [
          80305,
          26978
        ]
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l03.reflect.hint",
      strongHintKey: "content.u02l03.reflect.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l03-reflect",
        promptKey: "content.u02l03.reflect.prompt",
        answer: 76050
      }
    },
    play: {
      titleKey: "content.u02l03.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u02l03.play.hint",
      strongHintKey: "content.u02l03.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u02l03-play",
        promptKey: "content.u02l03.play.prompt",
        choiceKeys: [
          "content.u02l03.play.c0",
          "content.u02l03.play.c1",
          "content.u02l03.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u02l03.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l03.check.hint",
      strongHintKey: "content.u02l03.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l03-check",
        promptKey: "content.u02l03.check.prompt",
        answer: 301235
      }
    }
  },
  "MATH-5P-U02-L04": {
    objectiveKey: "content.u02l04.objective",
    situationKey: "content.u02l04.situation",
    discoverKey: "content.u02l04.discover",
    manipulate: {
      titleKey: "content.common.title.manipulate",
      instructionKey: "content.u02l04.manipulate.instruction",
      hintKey: "content.u02l04.manipulate.hint",
      strongHintKey: "content.u02l04.manipulate.strongHint",
      exercise: {
        kind: "step-order",
        id: "u02l04-manipulate",
        stepKeys: [
          "content.u02l04.manipulate.s0",
          "content.u02l04.manipulate.s1",
          "content.u02l04.manipulate.s2",
          "content.u02l04.manipulate.s3",
          "content.u02l04.manipulate.s4"
        ]
      }
    },
    exampleMethodKey: "content.u02l04.example.steps",
    examplePromptKeys: [
      "content.u02l04.example.easy",
      "content.u02l04.example.medium",
      "content.u02l04.example.reflection"
    ],
    practice: {
      titleKey: "content.common.title.practice",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l04.practice.hint",
      strongHintKey: "content.u02l04.practice.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l04-practice",
        promptKey: "content.u02l04.practice.prompt",
        answer: 13770,
        unitKey: "content.common.unit.objects"
      }
    },
    reflect: {
      titleKey: "content.common.title.reflect",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u02l04.reflect.hint",
      strongHintKey: "content.u02l04.reflect.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u02l04-reflect",
        promptKey: "content.u02l04.reflect.prompt",
        choiceKeys: [
          "content.u02l04.reflect.c0",
          "content.u02l04.reflect.c1",
          "content.u02l04.reflect.c2"
        ],
        answerIndex: 1
      }
    },
    play: {
      titleKey: "content.u02l04.play.title",
      instructionKey: "content.common.instruction.choice",
      hintKey: "content.u02l04.play.hint",
      strongHintKey: "content.u02l04.play.strongHint",
      exercise: {
        kind: "text-choice",
        id: "u02l04-play",
        promptKey: "content.u02l04.play.prompt",
        choiceKeys: [
          "content.u02l04.play.c0",
          "content.u02l04.play.c1",
          "content.u02l04.play.c2"
        ],
        answerIndex: 2
      }
    },
    rememberKey: "content.u02l04.remember",
    check: {
      titleKey: "content.common.title.check",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02l04.check.hint",
      strongHintKey: "content.u02l04.check.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02l04-check",
        promptKey: "content.u02l04.check.prompt",
        answer: 16550,
        unitKey: "content.common.unit.objects"
      }
    }
  }
};

export const UNIT_02_EVALUATION: EvaluationContent = {
  introKey: "content.common.evaluationIntro",
  items: [
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02eval.q1.hint",
      strongHintKey: "content.u02eval.q1.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02eval-q1",
        promptKey: "content.u02eval.q1.prompt",
        answer: 7260
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.u02eval.q2.hint",
      strongHintKey: "content.u02eval.q2.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u02eval-q2",
        operation: "+",
        operands: [
          105608,
          9794,
          888
        ]
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.column",
      hintKey: "content.u02eval.q3.hint",
      strongHintKey: "content.u02eval.q3.strongHint",
      exercise: {
        kind: "column-calc",
        id: "u02eval-q3",
        operation: "-",
        operands: [
          500000,
          198765
        ]
      }
    },
    {
      titleKey: "content.common.title.question",
      instructionKey: "content.common.instruction.numeric",
      hintKey: "content.u02eval.q4.hint",
      strongHintKey: "content.u02eval.q4.strongHint",
      exercise: {
        kind: "numeric-question",
        id: "u02eval-q4",
        promptKey: "content.u02eval.q4.prompt",
        answer: 16550,
        unitKey: "content.common.unit.objects"
      }
    }
  ]
};
