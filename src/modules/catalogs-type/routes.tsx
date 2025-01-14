import { RouteProps } from "react-router";
import CatalogTypeCreatePage from "./create/page";
import CatalogTypeEditPage from "./edit/page";
import CatalogTypesSearchPage from "./search/page";

const parentPath = "/catalogs-type";
const CatalogsTypeModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: CatalogTypeCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: CatalogTypeEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: CatalogTypesSearchPage,
  },
];

export default CatalogsTypeModuleRoutes;
