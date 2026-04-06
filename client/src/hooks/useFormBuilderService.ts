import { useState } from "react";
import { QuestionType, type QuestionInput } from "shared-types";
import { useCreateFormMutation } from "../store/api";
import { useRouter } from "./useRouter";

export function useFormBuilderService() {
  const [title, setTitle] = useState("Нова форма");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<QuestionInput[]>([
    {
      type: QuestionType.TEXT,
      title: "",
      required: false,
      options: ["Варіант 1"],
    },
  ]);
  const [createForm, { isLoading }] = useCreateFormMutation();
  const { navigate } = useRouter();

  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    message: string;
    title?: string;
  }>({ isOpen: false, message: "" });
  const closeModal = () => setModalConfig({ ...modalConfig, isOpen: false });

  const addQuestion = () =>
    setQuestions([
      ...questions,
      {
        type: QuestionType.TEXT,
        title: "",
        required: false,
        options: ["Варіант 1"],
      },
    ]);

  const updateQuestion = (index: number, updates: Partial<QuestionInput>) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], ...updates };
    setQuestions(updated);
  };

  const removeQuestion = (index: number) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const saveForm = async () => {
    if (!title.trim()) {
      setModalConfig({
        isOpen: true,
        title: "Відсутня назва",
        message:
          "Назва форми є обов'язковою. Будь ласка, вкажіть її перед збереженням.",
      });
      return;
    }

    let hasErrors = false;

    const cleanedQuestions = questions.map((q) => {
      if (!q.title.trim()) hasErrors = true;

      if (
        q.type === QuestionType.MULTIPLE_CHOICE ||
        q.type === QuestionType.CHECKBOX
      ) {
        const validOptions = (q.options || [])
          .map((opt) => opt.trim())
          .filter((opt) => opt.length > 0);
        const uniqueOptions = Array.from(new Set(validOptions));

        if (uniqueOptions.length === 0) hasErrors = true;

        return { ...q, options: uniqueOptions };
      }
      return q;
    });

    if (hasErrors) {
      setModalConfig({
        isOpen: true,
        title: "Неповні дані",
        message:
          "Будь ласка, заповніть усі заголовки запитань та переконайтеся, що питання з вибором мають хоча б один варіант відповіді.",
      });
      return;
    }

    try {
      await createForm({
        title,
        description,
        questions: cleanedQuestions,
      }).unwrap();
      navigate("/");
    } catch (err) {
      console.error("Помилка при збереженні форми", err);
      setModalConfig({
        isOpen: true,
        title: "Помилка збереження",
        message: "Не вдалося зберегти форму. Перевірте з'єднання з сервером.",
      });
    }
  };

  return {
    title,
    setTitle,
    description,
    setDescription,
    questions,
    addQuestion,
    updateQuestion,
    removeQuestion,
    saveForm,
    isSaving: isLoading,
    modalConfig,
    closeModal,
  };
}
