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
      render: () => (isAuthenticated ? <Redirect to="/" /> : <SigninPage />),
    },
    {
      path: `${parentPath}/signup`,
      render: () =>
        isAuthenticated ? <Redirect to="/" /> : <h1>- Registro -</h1>,
    },
  ];
};

export default GetAuthModuleRoutes;
