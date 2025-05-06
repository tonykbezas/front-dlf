import { useLocation } from "react-router";
import BillDocumentContainer from "./containers/electronic-document.container";
import CredditNoteDocumentContainer from "./containers/credit-note-document.container";
import NotFoundMessageComponent from "@atoms/messages/not-fount-message.component";

const ElectronicDocumentCreatePage = () => {
  // const searchParams = useSearchParams();
  // const code = searchParams.get('code');
  // const { code } = useParams<{ code: string }>();
  const location = useLocation();

  // Obtener los parámetros de consulta
  const queryParams = new URLSearchParams(location.search);
  const code = queryParams.get("code"); // Obtener el valor del parámetro "code"

  console.log({code});

  if (code === "TAX-DOC-BILL") {
    return <BillDocumentContainer />;
  }

  if (code === "TAX-DOC-SALES-NOTE") {
    return <CredditNoteDocumentContainer />;
  }

  return <NotFoundMessageComponent />;
};

export default ElectronicDocumentCreatePage;
