import { RouteProps } from "react-router";
import CatalogCreatePage from "./create/page";
import CatalogEditPage from "./edit/page";
import CatalogsSearchPage from "./search/page";
import { appInformation } from "@constants/app.constants";
// import { IGetModuleRoutesProps } from "@interfaces/global.interface";

const parentPath = `${appInformation.rootPath}/catalogs`;
const CatalogsModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: CatalogCreatePage,
    // exact: true,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: CatalogEditPage,
    // exact: true,
  },
  {
    path: `${parentPath}/search`,
    component: CatalogsSearchPage,
    // exact: true,
  },
];

export default CatalogsModuleRoutes;

// const GetCatalogsModuleRoutes = ({
//   isAuthenticated,
// }: IGetModuleRoutesProps): RouteProps[] => {
//   return [
//     {
//       path: `${parentPath}/create`,
//       render: () =>
//         isAuthenticated ? (
//           <CatalogCreatePage />
//         ) : (
//           <Redirect to="/auth/signin" />
//         ),
//     },
//     {
//       path: `${parentPath}/edit/:id`,
//       render: () =>
//         isAuthenticated ? <CatalogEditPage /> : <Redirect to="/auth/signin" />,
//     },
//     {
//       path: `${parentPath}/search`,
//       render: () =>
//         isAuthenticated ? (
//           <CatalogsSearchPage />
//         ) : (
//           <Redirect to="/auth/signin" />
//         ),
//     },
//   ];
// };

// export default GetCatalogsModuleRoutes;
