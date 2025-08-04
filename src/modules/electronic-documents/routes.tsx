import { RouteProps } from "react-router";
import ElectronicDocumentCreatePage from "./create/page";
import ElectronicDocumentsSearchPage from "./search/page";
import { appInformation } from "@constants/app.constants";
import ElectronicDocumentEditPage from "./edit/page";

const parentPath = `${appInformation.rootPath}/electronic-documents`;

const ElectronicDocumentsModuleRoutes: RouteProps[] = [
  {
    path: `${parentPath}/create`,
    component: ElectronicDocumentCreatePage,
  },
  {
    path: `${parentPath}/view/:id`,
    component: () => <>Vista del comprobante</>,
  },
  {
    path: `${parentPath}/edit/:id`,
    component: ElectronicDocumentEditPage,
  },
  {
    path: `${parentPath}/search`,
    component: ElectronicDocumentsSearchPage,
  },
];

export default ElectronicDocumentsModuleRoutes;
