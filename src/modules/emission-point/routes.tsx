import { RouteProps } from "react-router";

import EmissionPointCreatePage from "./create/page";
import EmissionPointEditPage from "./edit/page";
import EmissionPointsSearchPage from "./search/page";
import { appInformation } from "@constants/app.constants";

const parentPath = `${appInformation.rootPath}/emission-point`;

const EmissionPointsModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: EmissionPointCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: EmissionPointEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: EmissionPointsSearchPage,
  },
];

export default EmissionPointsModuleRoutes;
