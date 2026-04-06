export const QuestionType = {
  TEXT: "TEXT",
  MULTIPLE_CHOICE: "MULTIPLE_CHOICE",
  CHECKBOX: "CHECKBOX",
  DATE: "DATE",
} as const;

export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType];

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  options?: string[];
  required: boolean;
}

export interface Form {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

export interface Answer {
  questionId: string;
  value: string[];
}

export interface Response {
  id: string;
  formId: string;
  answers: Answer[];
  submittedAt: string;
}

export type QuestionInput = Omit<Question, "id"> & { id?: string };

export interface CreateFormInput {
  title: string;
  description?: string;
  questions: QuestionInput[];
}

export interface SubmitResponseInput {
  formId: string;
  answers: Answer[];
}
