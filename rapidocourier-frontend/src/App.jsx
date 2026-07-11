import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast"; // Importamos el contenedor de alertas
import { Login } from "./pages/Login";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { DashboardLayout } from "./components/DashboardLayout";
import { Categorias } from "./pages/dashboard/Categorias";
import { Paquetes } from "./pages/dashboard/Paquetes";

function App() {
  return (
    <>
      <Toaster position="top-right" />

      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard/categorias" element={<Categorias />} />
              

              <Route
                path="/dashboard"
                element={<Navigate to="/dashboard/categorias" replace />}
              />

              <Route path="/dashboard/paquetes" element={<Paquetes />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route
            path="*"
            element={
              <h1 className="text-center mt-20 text-2xl font-bold">
                404 - Página no encontrada
              </h1>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
