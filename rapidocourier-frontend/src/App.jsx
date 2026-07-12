import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { DashboardLayout } from "./components/DashboardLayout";
import { Categorias } from "./pages/dashboard/Categorias";
import { Paquetes } from "./pages/dashboard/Paquetes";
import { DetallePaquete } from "./pages/dashboard/DetallePaquete";
import { Clientes } from "./pages/dashboard/Clientes";

function App() {
  return (
    <div className="font-poppins">
      <Toaster position="top-right" />

      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard/categorias" element={<Categorias />} />

              <Route
                path="/dashboard"
                element={<Navigate to="/dashboard/categorias" replace />}
              />

              <Route path="/dashboard/paquetes" element={<Paquetes />} />
              <Route
                path="/dashboard/paquetes/:id"
                element={<DetallePaquete />}
              />
              <Route path="/dashboard/clientes" element={<Clientes />} />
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
    </div>
  );
}

export default App;
