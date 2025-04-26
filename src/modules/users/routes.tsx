import { RouteProps } from "react-router";
import ProfilePage from "./view/page";
import { appInformation } from "@constants/app.constants";
import EditUserPage from "./edit/page";
import CreateUserPage from "./create/page";

const parentPath = `${appInformation.rootPath}/users`;

const UsersModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: CreateUserPage,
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
    path: `${parentPath}/profile/edit/:id`,
    component: EditUserPage,
  },
  {
    path: `${parentPath}/profile/:id`,
    component: ProfilePage,
  },
  {
    path: `${appInformation.rootPath}/profile/edit`,
    component: EditUserPage,
  },
  {
    path: `${appInformation.rootPath}/profile`,
    component: ProfilePage,
  },
];

export default UsersModuleRoutes;
