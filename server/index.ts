import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { v4 as uuidv4 } from "uuid";

import {
  Form,
  Response,
  CreateFormInput,
  SubmitResponseInput,
} from "shared-types";

const formsStore: Form[] = [];
const responsesStore: Response[] = [];

const typeDefs = `#graphql
  enum QuestionType {
    TEXT
    MULTIPLE_CHOICE
    CHECKBOX
    DATE
  }

  type Question {
    id: ID!
    type: QuestionType!
    title: String!
    options: [String!]
    required: Boolean!
  }

  type Form {
    id: ID!
    title: String!
    description: String
    questions: [Question!]!
  }

  type Answer {
    questionId: ID!
    value: [String!]!
  }

  type Response {
    id: ID!
    formId: ID!
    answers: [Answer!]!
    submittedAt: String!
  }

  input QuestionInput {
    type: QuestionType!
    title: String!
    options: [String!]
    required: Boolean!
  }

  input AnswerInput {
    questionId: ID!
    value: [String!]!
  }

  type Query {
    forms: [Form!]!
    form(id: ID!): Form
    responses(formId: ID!): [Response!]!
  }

  type Mutation {
    createForm(title: String!, description: String, questions: [QuestionInput!]!): Form!
    submitResponse(formId: ID!, answers: [AnswerInput!]!): Response!
  }
`;

const resolvers = {
  Query: {
    forms: () => formsStore,

    form: (_: any, { id }: { id: string }) =>
      formsStore.find((f) => f.id === id) || null,

    responses: (_: any, { formId }: { formId: string }) =>
      responsesStore.filter((r) => r.formId === formId),
  },
  Mutation: {
    createForm: (_: any, args: CreateFormInput) => {
      const newForm: Form = {
        id: uuidv4(),
        title: args.title,
        description: args.description,

        questions: args.questions.map((q) => ({ ...q, id: uuidv4() })),
      };
      formsStore.push(newForm);
      return newForm;
    },

    submitResponse: (_: any, args: SubmitResponseInput) => {
      const newResponse: Response = {
        id: uuidv4(),
        formId: args.formId,
        answers: args.answers,
        submittedAt: new Date().toISOString(),
      };
      responsesStore.push(newResponse);
      return newResponse;
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

startStandaloneServer(server, {
  listen: { port: 4002 },
}).then(({ url }) => {
  console.log(`🚀 GraphQL сервер успішно запущено за адресою: ${url}`);
});
