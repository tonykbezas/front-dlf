import { RouteProps } from "react-router";
import StadisticsPage from "./stadistics/page";
import Reportspage from "./reports/page";
import { appInformation } from "@constants/app.constants";

const parentPath = `${appInformation.rootPath}`;

const DashboardModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/reports`,
    component: Reportspage,
  },
  {
    path: `${parentPath}/statistics`,
    component: StadisticsPage,
  },
];

export default DashboardModuleRoutes;
