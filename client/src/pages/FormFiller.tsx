import React, { useState } from "react";
import { CheckCircle, Send, AlertCircle, ArrowLeft } from "lucide-react";
import { QuestionType } from "shared-types";
import { useGetFormQuery } from "../store/api";
import { useFormFillerService } from "../hooks/useFormFillerService";
import { Layout } from "../components/Layout";
import { Modal } from "../components/Modal";
import { useRouter } from "../hooks/useRouter";

export const FormFiller: React.FC<{ id: string }> = ({ id }) => {
  const { data: form, isLoading, error } = useGetFormQuery(id);
  const {
    answers,
    handleAnswerChange,
    errors,
    submit,
    isSubmitting,
    isSuccess,
    resetForm,
    modalConfig,
    closeModal,
  } = useFormFillerService(id, form?.questions);
  const { navigate } = useRouter();

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  if (isLoading)
    return (
      <Layout>
        <div className="flex justify-center py-20">
          <div className="animate-pulse text-purple-600 font-medium">
            Завантаження форми...
          </div>
        </div>
      </Layout>
    );
  if (error || !form)
    return (
      <Layout>
        <div className="text-center py-20 text-red-500 bg-white rounded-lg border border-red-100 shadow-sm">
          <p className="mb-4">
            Не вдалося знайти форму. Можливо, посилання застаріло або форму
            видалено.
          </p>
          <button
            onClick={() => navigate("/")}
            className="text-purple-600 font-medium hover:underline"
          >
            Повернутися на головну
          </button>
        </div>
      </Layout>
    );

  if (isSuccess)
    return (
      <Layout>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 border-t-8 border-t-purple-600 p-10 text-center">
          <CheckCircle
            className="mx-auto text-green-500 mb-6"
            size={56}
            strokeWidth={1.5}
          />
          <h2 className="text-3xl font-normal mb-3 text-gray-800 break-words">
            {form.title}
          </h2>
          <p className="text-gray-600 text-lg">
            Вашу відповідь було успішно записано.
          </p>
          <div className="mt-8 flex justify-center gap-6">
            <button
              onClick={() => navigate("/")}
              className="text-gray-500 font-medium hover:underline"
            >
              На головну
            </button>
            <button
              onClick={resetForm}
              className="text-purple-600 font-medium hover:underline"
            >
              Надіслати іншу відповідь
            </button>
          </div>
        </div>
      </Layout>
    );

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <Layout title={form.title}>
      <div className="mb-4 mt-2">
        <button
          onClick={() => navigate("/")}
          className="text-gray-500 hover:text-gray-800 flex items-center text-sm font-medium transition-colors w-fit"
        >
          <ArrowLeft size={16} className="mr-1" /> Назад на головну
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 border-t-8 border-t-purple-600 p-8 mb-4">
          <h1 className="text-4xl mb-3 text-gray-900 font-normal break-words">
            {form.title}
          </h1>
          {form.description && (
            <p className="text-gray-600 break-words">{form.description}</p>
          )}
          {form.questions.some(
            (q) =>
              q.required &&
              (!answers[q.id] ||
                answers[q.id].length === 0 ||
                answers[q.id][0]?.trim() === ""),
          ) && (
            <div className="text-red-600 text-sm mt-6 font-medium flex items-center gap-1">
              <span className="text-lg leading-none">*</span> Обов'язкове поле
            </div>
          )}
        </div>

        {form.questions.map((q) => (
          <div
            key={q.id}
            className={`bg-white rounded-xl shadow-sm border ${errors[q.id] ? "border-red-400 ring-1 ring-red-100" : "border-gray-200"} p-8 mb-4 transition-all duration-200`}
          >
            <div className="mb-6 text-base text-gray-800 font-medium break-words">
              {q.title}{" "}
              {q.required && (
                <span className="text-red-600 ml-1" title="Обов'язкове поле">
                  *
                </span>
              )}
            </div>

            {q.type === QuestionType.TEXT && (
              <input
                type="text"
                placeholder="Ваша відповідь"
                value={answers[q.id]?.[0] || ""}
                onChange={(e) => handleAnswerChange(q.id, [e.target.value])}
                className="w-full md:w-1/2 outline-none border-b border-gray-300 hover:border-gray-400 focus:border-purple-600 focus:border-b-2 py-2 transition-colors bg-transparent"
              />
            )}

            {q.type === QuestionType.MULTIPLE_CHOICE && (
              <div className="space-y-4">
                {q.options?.map((opt, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-3 cursor-pointer group w-fit max-w-full"
                  >
                    <div className="relative flex items-center justify-center flex-shrink-0">
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={opt}
                        checked={answers[q.id]?.[0] === opt}
                        onClick={(e) => {
                          if (answers[q.id]?.[0] === opt) {
                            e.preventDefault();
                            handleAnswerChange(q.id, []);
                          } else {
                            handleAnswerChange(q.id, [opt]);
                          }
                        }}
                        onChange={() => {}}
                        className="w-5 h-5 opacity-0 absolute cursor-pointer"
                      />
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${answers[q.id]?.[0] === opt ? "border-purple-600" : "border-gray-400 group-hover:border-gray-500"}`}
                      >
                        {answers[q.id]?.[0] === opt && (
                          <div className="w-2.5 h-2.5 bg-purple-600 rounded-full" />
                        )}
                      </div>
                    </div>
                    <span className="text-gray-800 break-words">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === QuestionType.CHECKBOX && (
              <div className="space-y-4">
                {q.options?.map((opt, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-3 cursor-pointer group w-fit max-w-full"
                  >
                    <div className="relative flex items-center justify-center flex-shrink-0">
                      <input
                        type="checkbox"
                        checked={answers[q.id]?.includes(opt) || false}
                        onChange={(e) => {
                          const current = answers[q.id] || [];
                          const updated = e.target.checked
                            ? [...current, opt]
                            : current.filter((val) => val !== opt);
                          handleAnswerChange(q.id, updated);
                        }}
                        className="w-5 h-5 opacity-0 absolute cursor-pointer"
                      />
                      <div
                        className={`w-5 h-5 rounded-[3px] border-2 flex items-center justify-center transition-colors ${answers[q.id]?.includes(opt) ? "border-purple-600 bg-purple-600" : "border-gray-400 group-hover:border-gray-500"}`}
                      >
                        {answers[q.id]?.includes(opt) && (
                          <CheckCircle
                            size={14}
                            className="text-white"
                            strokeWidth={3}
                          />
                        )}
                      </div>
                    </div>
                    <span className="text-gray-800 break-words">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === QuestionType.DATE && (
              <input
                type="date"
                value={answers[q.id]?.[0] || ""}
                onChange={(e) => handleAnswerChange(q.id, [e.target.value])}
                className="outline-none border border-gray-300 rounded-md focus:border-purple-600 focus:ring-1 focus:ring-purple-600 py-2 px-3 transition-all text-gray-700 bg-white"
              />
            )}

            {errors[q.id] && (
              <div className="text-red-600 text-sm mt-4 flex items-center font-medium bg-red-50 p-3 rounded-md border border-red-100">
                <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                {errors[q.id]}
              </div>
            )}
          </div>
        ))}

        <div className="mt-8 pb-10">
          {hasErrors && (
            <div className="mb-4 text-red-600 text-sm font-medium flex items-center justify-end bg-red-50 p-3 rounded-md border border-red-100">
              <AlertCircle size={18} className="mr-2" />
              Будь ласка, заповніть усі обов'язкові поля вище.
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-2.5 rounded-md font-medium shadow-md disabled:opacity-70 flex items-center transition-colors"
            >
              {isSubmitting ? "Надсилання..." : "Надіслати"}{" "}
              <Send size={18} className="ml-2" />
            </button>
            <button
              type="button"
              onClick={() => setIsConfirmOpen(true)}
              className="text-purple-600 hover:bg-purple-50 px-4 py-2 rounded-md font-medium transition-colors"
            >
              Очистити форму
            </button>
          </div>
        </div>
      </form>

      <Modal
        isOpen={modalConfig.isOpen}
        onClose={closeModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type="alert"
      />

      <Modal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        title="Очистити форму?"
        message="Ви впевнені, що хочете очистити форму? Всі введені дані будуть безповоротно втрачені."
        type="danger"
        confirmText="Так, очистити"
        onConfirm={() => {
          resetForm();
          setIsConfirmOpen(false);
        }}
      />
    </Layout>
  );
};
