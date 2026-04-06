import React from "react";
import { Plus, FileText } from "lucide-react";
import { useGetFormsQuery } from "../store/api";
import { useRouter } from "../hooks/useRouter";
import { Layout } from "../components/Layout";

export const Home: React.FC = () => {
  const { data: forms, isLoading, error } = useGetFormsQuery();
  const { navigate } = useRouter();

  if (isLoading)
    return (
      <Layout>
        <div className="flex justify-center py-20">
          <div className="animate-pulse flex items-center text-purple-600 font-medium">
            Завантаження форм...
          </div>
        </div>
      </Layout>
    );
  if (error)
    return (
      <Layout>
        <div className="text-center py-10 text-red-500">
          Помилка з'єднання з сервером. Переконайтеся, що бекенд працює.
        </div>
      </Layout>
    );

  return (
    <Layout>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-normal text-gray-800">Останні форми</h2>
        <button
          onClick={() => navigate("/forms/new")}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-md font-medium flex items-center shadow-sm transition-colors"
        >
          <Plus size={18} className="mr-2" /> Створити форму
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {forms?.map((form) => (
          <div
            key={form.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-52 group cursor-pointer"
            onClick={() => navigate(`/forms/${form.id}/fill`)}
          >
            <div className="h-24 bg-purple-50 flex items-center justify-center border-b border-gray-100 group-hover:bg-purple-100 transition-colors">
              <FileText
                size={40}
                className="text-purple-300 group-hover:text-purple-400 transition-colors"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow justify-between">
              <div>
                <h3
                  className="font-medium text-gray-800 truncate"
                  title={form.title}
                >
                  {form.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                  {form.description || "Без опису"}
                </p>
              </div>
              <div className="flex gap-3 mt-3 pt-3 border-t border-gray-50 text-sm">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/forms/${form.id}/fill`);
                  }}
                  className="text-purple-600 font-medium hover:underline"
                >
                  Відкрити
                </button>
                <span className="text-gray-200">|</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/forms/${form.id}/responses`);
                  }}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Відповіді
                </button>
              </div>
            </div>
          </div>
        ))}
        {forms?.length === 0 && (
          <div className="col-span-full text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
            <FileText size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium text-lg">
              У вас ще немає форм
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};
