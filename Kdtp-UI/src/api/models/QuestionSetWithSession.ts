import type {QuestionSet} from "./QuestionSet.ts";

export type QuestionSetWithSession = {
    currentQuestionSet: number
    questionSets: QuestionSet[]
};
