import React from "react";
import { FileText } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  title = "Google Forms Lite",
}) => (
  <div className="min-h-screen bg-slate-50 pb-20">
    <header className="bg-white shadow-sm h-16 flex items-center px-6 sticky top-0 z-50">
      <FileText className="text-purple-600 mr-2" />
      <h1 className="text-xl text-gray-800 font-medium">{title}</h1>
    </header>
    <main className="max-w-3xl mx-auto pt-8 px-4">{children}</main>
  </div>
);
