import React from "react";
import { useAuth } from "../../context/AuthContext";
import Admin from "./Admin";
import ProductionHead from "./ProductionHead";
import BusinessHead from "./BusinessHead";
import AccountingHead from "./AccountingHead";
import RnDHead from "./RnDHead";
import HRManager from "./HRManager";
import { Navigate } from "react-router-dom";

const Dashboard = () => {
  const { authUser } = useAuth();

  if (!authUser) return <Navigate to="/login" replace />;

  switch (authUser.role) {
    case "ADMIN":
      return <Admin />;
    case "PRODUCTION_HEAD":
      return <ProductionHead />;
    case "BUSINESS_HEAD":
      return <BusinessHead />;
    case "ACCOUNTING_HEAD":
      return <AccountingHead />;
    case "R&D_HEAD":
      return <RnDHead />;
    case "HR_MANAGER":
      return <HRManager />;
    default:
      return <div>Unauthorized Role</div>;
  }
};

export default Dashboard;
