import { Redirect, RouteProps } from "react-router";
import SigninPage from "./signin/page";
import { IGetModuleRoutesProps } from "@interfaces/global.interface";

const parentPath = "/auth";
const GetAuthModuleRoutes = ({
  isAuthenticated,
}: IGetModuleRoutesProps): RouteProps[] => {
  return [
    {
      path: `${parentPath}/signin`,
      component: SigninPage,
      // render: () => (isAuthenticated ? <Redirect to="/" /> : <SigninPage />),
    },
    {
      path: `${parentPath}/signup`,
      component: () => <h1>- Registro -</h1>,
      // render: () =>
      //   isAuthenticated ? <Redirect to="/" /> : <h1>- Registro -</h1>,
    },
  ];
};

export default GetAuthModuleRoutes;
