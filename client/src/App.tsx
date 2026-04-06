import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { useRouter, matchRoute } from "./hooks/useRouter";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { FormBuilder } from "./pages/FormBuilder";
import { FormFiller } from "./pages/FormFiller";
import { FormResponses } from "./pages/FormResponses";

const AppContent: React.FC = () => {
  const { currentPath } = useRouter();
  let routeMatch;

  if (currentPath === "" || currentPath === "/") {
    return <Home />;
  } else if (currentPath === "/forms/new") {
    return <FormBuilder />;
  } else if ((routeMatch = matchRoute("/forms/:id/fill", currentPath))) {
    return <FormFiller id={routeMatch.id} />;
  } else if ((routeMatch = matchRoute("/forms/:id/responses", currentPath))) {
    return <FormResponses id={routeMatch.id} />;
  }

  return (
    <Layout>
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-gray-300 mb-4">404</h1>
        <p className="text-gray-500">Сторінку не знайдено</p>
      </div>
    </Layout>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
