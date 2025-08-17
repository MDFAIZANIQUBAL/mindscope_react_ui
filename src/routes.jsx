import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import LoginPage from "./components/Auth/LoginPage";
import RegisterPage from "./components/Auth/RegisterPage";
import UserDashboard from "./components/User/UserDashboard";
import SelectTechnology from "./components/User/SelectTechnology";
import Questionnaire from "./components/User/Questionnaire";
import ScoreReport from "./components/User/ScoreReport";
import AdminDashboard from "./components/Admin/AdminDashboard";
import ProtectedRoute from "./components/common/ProtectedRoute";




const AppRoutes = () => (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/*========== USER routes =====================*/}
        <Route path="/user/dashboard" element={<ProtectedRoute role="USER"><UserDashboard /></ProtectedRoute>} />
        <Route path="/user/select" element={<ProtectedRoute role="USER"><SelectTechnology /></ProtectedRoute>} />
        <Route path="/user/test" element={<ProtectedRoute role="USER"><Questionnaire /></ProtectedRoute>} />
        <Route path="/user/score" element={<ProtectedRoute role="USER"><ScoreReport /></ProtectedRoute>} />

        {/*=========== ADMIN route =====================*/}
        <Route path="/admin/dashboard" element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />

        {/*========= Unauthorized & NotFound ============*/}
        <Route path="/unauthorized" element={<div>Unauthorized Access</div>} />
        <Route path="*" element={<NotFound />} />
    </Routes>

);

export default AppRoutes;