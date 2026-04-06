import React from "react";
import { ArrowLeft, BarChart2 } from "lucide-react";
import { useGetFormQuery, useGetResponsesQuery } from "../store/api";
import { useRouter } from "../hooks/useRouter";
import { Layout } from "../components/Layout";

export const FormResponses: React.FC<{ id: string }> = ({ id }) => {
  const { data: form, isLoading: formLoading } = useGetFormQuery(id);
  const { data: responses, isLoading: responsesLoading } =
    useGetResponsesQuery(id);
  const { navigate } = useRouter();

  if (formLoading || responsesLoading)
    return (
      <Layout>
        <div className="flex justify-center py-20">
          <div className="animate-pulse text-purple-600">
            Завантаження відповідей...
          </div>
        </div>
      </Layout>
    );

  return (
    <Layout title={`Відповіді: ${form?.title || ""}`}>
      <div className="flex items-center gap-4 mb-6 mt-2">
        <button
          onClick={() => navigate("/")}
          className="text-gray-500 hover:bg-gray-200 p-2 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-3xl font-normal text-gray-900">Результати</h2>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8 flex items-center justify-between border-t-8 border-t-blue-500">
        <div>
          <div className="text-4xl font-light text-gray-900 mb-1">
            {responses?.length || 0}
          </div>
          <div className="text-gray-500 text-sm font-medium uppercase tracking-wider">
            відповідей
          </div>
        </div>
        <BarChart2 size={48} className="text-blue-100" />
      </div>

      {responses?.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
          <BarChart2 size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">Очікування відповідей...</p>
        </div>
      ) : (
        <div className="space-y-6 pb-10">
          {responses?.map((res, index) => (
            <div
              key={res.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-8"
            >
              <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                  Відповідь №{index + 1}
                </span>
                <span className="text-sm text-gray-400 font-mono">
                  {new Date(res.submittedAt).toLocaleString()}
                </span>
              </div>

              <div className="space-y-6">
                {form?.questions.map((q) => {
                  const ans = res.answers.find((a) => a.questionId === q.id);
                  return (
                    <div key={q.id}>
                      <div className="text-sm font-semibold text-gray-800 mb-2">
                        {q.title}
                      </div>
                      <div className="text-gray-800 bg-gray-50 px-4 py-3 rounded-lg border border-gray-100">
                        {ans && ans.value.length > 0 ? (
                          <div className="flex flex-col gap-1">
                            {ans.value.map((v, i) => (
                              <span
                                key={i}
                                className="flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-gray-400 before:rounded-full before:mr-2"
                              >
                                {v}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-gray-400 italic">
                            Поле не заповнено
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};
