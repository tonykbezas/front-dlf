import { RouteProps } from "react-router";

import ProductCreatePage from "./create/page";
import ProductEditPage from "./edit/page";
import ProductsSearchPage from "./search/page";
import { appInformation } from "@constants/app.constants";

const parentPath = `${appInformation.rootPath}/products`;

const ProductsModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: ProductCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: ProductEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: ProductsSearchPage,
  },
];

export default ProductsModuleRoutes;
