import { RouteProps } from "react-router";
import ProfilePage from "./profile/page";
import { appInformation } from "@constants/app.constants";

const parentPath = `${appInformation.rootPath}/users`;

const UsersModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: () => <>Crear usuario</>,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: () => <>Editar usuario</>,
  },
  {
    path: `${parentPath}/search`,
    component: () => <>Buscar usuario</>,
  },
  {
    path: `${appInformation.rootPath}/profile/:id`,
    component: ProfilePage,
  },
];

export default UsersModuleRoutes;
