import { Route, Routes } from "react-router-dom";
import { AddEntry } from "./pages/CRUD_Pages/AddEntry/AddEntry";
import { Home } from "./pages/Home/Home";
import { NoPage } from "./pages/NoPage/NoPage";

export default function App() {
  return (
    <Routes>
      {/* The home page */}
      <Route index element={<Home />} />
      {/* Entry Creation Page */}
      <Route path="/addEntry" element={<AddEntry />} />
      {/* 404 Page */}
      <Route path="*" element={<NoPage />} />
    </Routes>
  );
}
