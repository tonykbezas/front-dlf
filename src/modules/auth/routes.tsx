import { Redirect, RouteProps } from "react-router";
import SigninPage from "./signin/page";
import { IGetModuleRoutesProps } from "@interfaces/global.interface";
import SignupPage from "./signup/page";

const parentPath = "/auth";
const GetAuthModuleRoutes = ({
  isAuthenticated,
}: IGetModuleRoutesProps): RouteProps[] => {
  return [
    {
      path: `${parentPath}/signin`,
      component: SigninPage,
    },
    {
      path: `${parentPath}/signup`,
      component: SignupPage,
    },
  ];
};

export default GetAuthModuleRoutes;
