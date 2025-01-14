import { RouteProps } from "react-router";
import CatalogCreatePage from "./create/page";
import CatalogEditPage from "./edit/page";
import CatalogsSearchPage from "./search/page";

const parentPath = "/catalogs";
const CatalogsModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: CatalogCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: CatalogEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: CatalogsSearchPage,
  },
];

export default CatalogsModuleRoutes;
