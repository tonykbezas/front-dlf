import { RouteProps } from "react-router";
import ClientCreatePage from "./create/page";
import ClientsSearchPage from "./search/page";
import ClientEditPage from "./edit/page";

const parentPath = "/clients";
const ClientsModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: ClientCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: ClientEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: ClientsSearchPage,
  },
];

export default ClientsModuleRoutes;
