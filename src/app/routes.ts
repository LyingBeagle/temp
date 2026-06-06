import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { MainDashboard } from "./components/MainDashboard";
import { GridMonitor } from "./components/GridMonitor";
import { SimulationControl } from "./components/SimulationControl";
import { Reports } from "./components/Reports";
import { Settings } from "./components/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: MainDashboard },
      { path: "grid", Component: GridMonitor },
      { path: "simulation", Component: SimulationControl },
      { path: "reports", Component: Reports },
      { path: "settings", Component: Settings },
    ],
  },
]);
