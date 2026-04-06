import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  Answer,
  Form,
  QuestionInput,
  Response as FormResponse,
} from "shared-types";

const graphqlBaseQuery =
  ({ baseUrl }: { baseUrl: string }) =>
  async ({ body }: { body: string }) => {
    try {
      const response = await fetch(baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });
      const result = await response.json();
      if (result.errors) return { error: { status: 500, data: result.errors } };
      return { data: result.data };
    } catch (error) {
      return { error: { status: "FETCH_ERROR", error: String(error) } };
    }
  };

export const api = createApi({
  reducerPath: "api",
  baseQuery: graphqlBaseQuery({ baseUrl: "http://localhost:4002/" }),
  tagTypes: ["Form", "Response"],
  endpoints: (builder) => ({
    getForms: builder.query<Form[], void>({
      query: () => ({
        body: JSON.stringify({
          query: `query { forms { id title description } }`,
        }),
      }),
      transformResponse: (res: any) => res.forms,
      providesTags: ["Form"],
    }),
    getForm: builder.query<Form, string>({
      query: (id) => ({
        body: JSON.stringify({
          query: `query GetForm($id: ID!) { form(id: $id) { id title description questions { id type title options required } } }`,
          variables: { id },
        }),
      }),
      transformResponse: (res: any) => res.form,
    }),
    getResponses: builder.query<FormResponse[], string>({
      query: (formId) => ({
        body: JSON.stringify({
          query: `query GetResponses($formId: ID!) { responses(formId: $formId) { id formId submittedAt answers { questionId value } } }`,
          variables: { formId },
        }),
      }),
      transformResponse: (res: any) => res.responses,
      providesTags: ["Response"],
    }),
    createForm: builder.mutation<
      Form,
      { title: string; description?: string; questions: QuestionInput[] }
    >({
      query: (variables) => ({
        body: JSON.stringify({
          query: `mutation CreateForm($title: String!, $description: String, $questions: [QuestionInput!]!) { createForm(title: $title, description: $description, questions: $questions) { id } }`,
          variables,
        }),
      }),
      invalidatesTags: ["Form"],
    }),
    submitResponse: builder.mutation<
      FormResponse,
      { formId: string; answers: Answer[] }
    >({
      query: (variables) => ({
        body: JSON.stringify({
          query: `mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]!) { submitResponse(formId: $formId, answers: $answers) { id } }`,
          variables,
        }),
      }),
      invalidatesTags: ["Response"],
    }),
  }),
});

export const {
  useGetFormsQuery,
  useGetFormQuery,
  useGetResponsesQuery,
  useCreateFormMutation,
  useSubmitResponseMutation,
} = api;
