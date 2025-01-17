import { RouteProps } from "react-router";

import EstablishmentCreatePage from "./create/page";
import EstablishmentEditPage from "./edit/page";
import EstablishmentsSearchPage from "./search/page";
import { appInformation } from "@constants/app.constants";

const parentPath = `${appInformation.rootPath}/establishments`;

const EstablishmentsModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: EstablishmentCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: EstablishmentEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: EstablishmentsSearchPage,
  },
];

export default EstablishmentsModuleRoutes;
