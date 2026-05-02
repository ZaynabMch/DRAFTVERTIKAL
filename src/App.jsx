import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import ChangesList from "./ChangesList";
import CreateChangeForm from "./CreateChangeForm";
import ChangeAnalyticsPage from "./ChangeAnalyticsPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/create" />} />
          <Route path="/changes" element={<ChangesList />} />
          <Route path="/create" element={<CreateChangeForm />} />
          <Route path="/patients" element={<div>Patienter</div>} />
          <Route path="/dashboard" element={<div>Dashboard</div>} />
          <Route path="/changes/:id" element={<ChangeAnalyticsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App; 