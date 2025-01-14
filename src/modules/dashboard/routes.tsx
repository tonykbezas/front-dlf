import { RouteProps } from "react-router";
import StadisticsPage from "./stadistics/page";
import Reportspage from "./reports/page";

const parentPath = "/dashboard";
const DashboardModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/reports`,
    component: Reportspage,
  },
  {
    path: `${parentPath}/stadistics`,
    component: StadisticsPage,
  },
  {
    path: `${parentPath}`,
    component: StadisticsPage,
  },
];

export default DashboardModuleRoutes;
