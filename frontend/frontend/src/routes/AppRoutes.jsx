import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/login/Login";
import CustomerDashboard from "../pages/customer/CustomerDashboard";
import AgentDashboard from "../pages/agent/AgentDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";

import AdminUsers from "../pages/admin/AdminUsers";
import AgentManagement from "../pages/admin/AgentManagement";
import FAQManager from "../pages/admin/FAQManager";
import KBManager from "../pages/admin/KBManager";
import Landing from "../pages/Landing";


import ProtectedRoute from "../auth/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      <Route path="/login" element={<Login />} />
      


      <Route
        path="/customer"
        element={
          <ProtectedRoute role="customer">
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/agent"
        element={
          <ProtectedRoute role="agent">
            <AgentDashboard />
          </ProtectedRoute>
        }
      />

      {/* ADMIN ROUTES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      >
        {/* dashboard default */}
        <Route index element={<div />} />

        <Route path="users" element={<AdminUsers />} />
        <Route path="agents" element={<AgentManagement />} />
        <Route path="kb" element={<KBManager />} />
        <Route path="faqs" element={<FAQManager />} />
      </Route>
    </Routes>
  );
}
