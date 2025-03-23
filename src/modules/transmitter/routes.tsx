import { RouteProps } from "react-router";

import TransmitterCreatePage from "./create/page";
import TransmitterEditPage from "./edit/page";
import TransmittersSearchPage from "./search/page";
import { appInformation } from "@constants/app.constants";

const parentPath = `${appInformation.rootPath}/transmitter`;

const TransmittersModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: TransmitterCreatePage,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: TransmitterEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: TransmittersSearchPage,
  },
];

export default TransmittersModuleRoutes;
