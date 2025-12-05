import type React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Layout } from "../components/Layout";
import { DashboardPage } from "../pages/dashboard";
import { NoteCreatePage } from "../pages/notes/create";
import { NoteDetailsPage } from "../pages/notes/details";
import { NoteEditPage } from "../pages/notes/edit";

export const Router: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<DashboardPage />} />
        
        <Route element={<Layout />}>
          <Route path="notes/create" element={<NoteCreatePage />} />
          <Route path="notes/:id/edit" element={<NoteEditPage />} />
          <Route path="notes/:id" element={<NoteDetailsPage />} />
        </Route>
        
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};