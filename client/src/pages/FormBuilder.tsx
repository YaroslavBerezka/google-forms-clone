import React from "react";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import { QuestionType } from "shared-types";
import { useFormBuilderService } from "../hooks/useFormBuilderService";
import { useRouter } from "../hooks/useRouter";
import { Layout } from "../components/Layout";
import { Modal } from "../components/Modal";

export const FormBuilder: React.FC = () => {
  const {
    title,
    setTitle,
    description,
    setDescription,
    questions,
    addQuestion,
    updateQuestion,
    removeQuestion,
    saveForm,
    isSaving,
    modalConfig,
    closeModal,
  } = useFormBuilderService();
  const { navigate } = useRouter();

  return (
    <Layout title="Конструктор форм">
      <div className="mb-4">
        <button
          onClick={() => navigate("/")}
          className="text-gray-500 hover:text-gray-800 flex items-center text-sm font-medium transition-colors"
        >
          <ArrowLeft size={16} className="mr-1" /> Назад
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 border-t-8 border-t-purple-600 p-8 mb-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Назва форми"
          className="w-full text-4xl mb-4 border-b border-transparent hover:border-gray-200 focus:border-purple-600 outline-none pb-2 transition-colors font-normal text-gray-900"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Опис форми"
          className="w-full text-gray-600 border-b border-transparent hover:border-gray-200 focus:border-purple-600 outline-none pb-1 transition-colors text-sm"
        />
      </div>

      {questions.map((q, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-4 relative group hover:border-gray-300 transition-colors"
        >
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <input
              type="text"
              value={q.title}
              onChange={(e) => updateQuestion(index, { title: e.target.value })}
              placeholder="Запитання"
              className="flex-grow text-base bg-gray-50 border-b-2 border-gray-200 focus:border-purple-600 focus:bg-gray-100 outline-none p-4 rounded-t-md transition-colors font-medium"
            />
            <select
              value={q.type}
              onChange={(e) =>
                updateQuestion(index, { type: e.target.value as QuestionType })
              }
              className="p-3 border border-gray-300 rounded-md outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 bg-white min-w-[200px]"
            >
              <option value={QuestionType.TEXT}>
                Текст (коротка відповідь)
              </option>
              <option value={QuestionType.MULTIPLE_CHOICE}>
                Один зі списку
              </option>
              <option value={QuestionType.CHECKBOX}>Кілька зі списку</option>
              <option value={QuestionType.DATE}>Дата</option>
            </select>
          </div>

          {(q.type === QuestionType.MULTIPLE_CHOICE ||
            q.type === QuestionType.CHECKBOX) && (
            <div className="pl-4 mb-4 space-y-3 mt-4">
              {q.options?.map((opt, optIdx) => (
                <div key={optIdx} className="flex items-center gap-3 group/opt">
                  {q.type === QuestionType.MULTIPLE_CHOICE ? (
                    <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-sm" />
                  )}
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const newOpts = [...(q.options || [])];
                      newOpts[optIdx] = e.target.value;
                      updateQuestion(index, { options: newOpts });
                    }}
                    className="flex-grow outline-none border-b border-transparent hover:border-gray-300 focus:border-purple-600 py-1"
                  />
                  <button
                    onClick={() => {
                      const newOpts = q.options?.filter((_, i) => i !== optIdx);
                      updateQuestion(index, { options: newOpts });
                    }}
                    className="text-gray-300 hover:text-red-500 opacity-0 group-hover/opt:opacity-100 transition-opacity"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              <div className="flex items-center gap-3 pt-2">
                {q.type === QuestionType.MULTIPLE_CHOICE ? (
                  <div className="w-4 h-4 rounded-full border-2 border-gray-200" />
                ) : (
                  <div className="w-4 h-4 border-2 border-gray-200 rounded-sm" />
                )}
                <button
                  onClick={() =>
                    updateQuestion(index, {
                      options: [
                        ...(q.options || []),
                        `Варіант ${(q.options?.length || 0) + 1}`,
                      ],
                    })
                  }
                  className="text-gray-400 hover:text-purple-600 text-sm font-medium transition-colors"
                >
                  Додати варіант
                </button>
              </div>
            </div>
          )}

          <div className="border-t border-gray-100 pt-4 mt-6 flex justify-end items-center gap-5">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer font-medium select-none">
              <span>Обов'язкове</span>
              <div
                className={`w-10 h-5 rounded-full relative transition-colors ${q.required ? "bg-purple-600" : "bg-gray-300"}`}
              >
                <input
                  type="checkbox"
                  checked={q.required}
                  onChange={(e) =>
                    updateQuestion(index, { required: e.target.checked })
                  }
                  className="opacity-0 w-0 h-0 absolute"
                />
                <div
                  className={`absolute top-0.5 left-0.5 bg-white w-4 h-4 rounded-full transition-transform ${q.required ? "translate-x-5" : "translate-x-0"}`}
                ></div>
              </div>
            </label>
            <div className="w-px h-6 bg-gray-200"></div>
            <button
              onClick={() => removeQuestion(index)}
              disabled={questions.length === 1}
              title={
                questions.length === 1
                  ? "Не можна видалити єдине запитання"
                  : "Видалити запитання"
              }
              className={`p-2 rounded-full transition-colors ${questions.length === 1 ? "text-gray-200 cursor-not-allowed" : "text-gray-400 hover:text-red-500 hover:bg-red-50"}`}
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      ))}

      <div className="flex justify-between items-center mt-8 pb-10">
        <button
          onClick={addQuestion}
          className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-5 py-2.5 rounded-md font-medium flex items-center shadow-sm transition-colors"
        >
          <Plus size={18} className="mr-2" /> Додати запитання
        </button>
        <button
          onClick={saveForm}
          disabled={isSaving}
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-2.5 rounded-md font-medium shadow-md disabled:opacity-70 flex items-center transition-colors"
        >
          {isSaving ? "Збереження..." : "Зберегти форму"}
        </button>
      </div>

      <Modal
        isOpen={modalConfig.isOpen}
        onClose={closeModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type="alert"
      />
    </Layout>
  );
};
