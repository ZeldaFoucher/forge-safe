// src/app/App.tsx
import { useState } from "react";
import { MainLayout } from "../components/layout/MainLayout";
import { HomePage } from "../pages/HomePage";
import { RiskSituationsPage } from "../pages/RiskSituationsPage";
import { EquipmentPage } from "../pages/EquipmentPage";
import { QuizPage } from "../pages/QuizPage";
import type { PageId } from "../types/navigation";

function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "risks":
        return <RiskSituationsPage />;
      case "equipment":
        return <EquipmentPage />;
      case "quiz":
        return <QuizPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <MainLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </MainLayout>
  );
}

export default App;