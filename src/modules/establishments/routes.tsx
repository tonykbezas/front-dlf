import { RouteProps } from "react-router";

import EstablishmentCreatePage from "./create/page";
import EstablishmentEditPage from "./edit/page";
import EstablishmentsSearchPage from "./search/page";

const parentPath = "/establishments";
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
