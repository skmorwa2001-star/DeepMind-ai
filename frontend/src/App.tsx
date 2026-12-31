
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthGate from "./components/common/AuthGate";
import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Datasets from "./pages/Datasets";
import Analysis from "./pages/Analysis";
import InsightsPage from "./pages/Insights";
import ChatPage from "./pages/Chat";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

import { DatasetProvider } from "./context/DatasetContext";

function App() {
  return (
    <AuthGate>
    <DatasetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/datasets" element={<Datasets />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DatasetProvider>
    </AuthGate>
  );
}

export default App;
