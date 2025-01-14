import { RouteProps } from "react-router";

import TaxCreatePage from "./create/page";
import TaxEditPage from "./edit/page";
import TaxesSearchPage from "./search/page";

const parentPath = "/taxes";
const TaxesModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: TaxCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: TaxEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: TaxesSearchPage,
  },
];

export default TaxesModuleRoutes;
