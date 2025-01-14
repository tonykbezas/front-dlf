import { RouteProps } from "react-router";
import SigninPage from "./signin/page";
import ProfilePage from "./profile/view/page";

const parentPath = "/catalogs";
const AuthModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/signin`,
    component: SigninPage,
  },
  {
    path: `${parentPath}/signup`,
    component: () => <>Registro</>,
  },
  {
    path: `/profile/:id`,
    component: ProfilePage,
  },
];

export default AuthModuleRoutes;