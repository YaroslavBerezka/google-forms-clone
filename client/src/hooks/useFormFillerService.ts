import { useState } from "react";
import { type Form } from "shared-types";
import { useSubmitResponseMutation } from "../store/api";

export function useFormFillerService(
  formId: string,
  questions: Form["questions"] = [],
) {
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitResponse, { isLoading, isSuccess, reset }] =
    useSubmitResponseMutation();

  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    message: string;
    title?: string;
  }>({ isOpen: false, message: "" });
  const closeModal = () => setModalConfig({ ...modalConfig, isOpen: false });

  const handleAnswerChange = (questionId: string, value: string[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (errors[questionId])
      setErrors((prev) => ({ ...prev, [questionId]: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;
    questions.forEach((q) => {
      const val = answers[q.id];
      if (q.required && (!val || val.length === 0 || val[0]?.trim() === "")) {
        newErrors[q.id] = "Це поле є обов'язковим";
        isValid = false;
      }
    });
    setErrors(newErrors);
    return isValid;
  };

  const submit = async () => {
    if (!validate()) return;
    const formattedAnswers = Object.entries(answers).map(
      ([questionId, value]) => ({ questionId, value }),
    );
    try {
      await submitResponse({ formId, answers: formattedAnswers }).unwrap();
    } catch (err) {
      console.error("Submission failed", err);
      setModalConfig({
        isOpen: true,
        title: "Помилка",
        message:
          "Не вдалося відправити відповідь. Перевірте з'єднання з сервером.",
      });
    }
  };

  const resetForm = () => {
    setAnswers({});
    setErrors({});
    reset();
  };

  return {
    answers,
    handleAnswerChange,
    errors,
    submit,
    isSubmitting: isLoading,
    isSuccess,
    resetForm,
    modalConfig,
    closeModal,
  };
}
