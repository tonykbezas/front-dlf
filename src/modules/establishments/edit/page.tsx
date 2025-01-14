import { EstablishmentEditContainer } from "./containers/establishment-edit.container";

export async function generateStaticParams() {
  return [];
}

const EstablishmentEditPage = () => {
  return <EstablishmentEditContainer />;
};

export default EstablishmentEditPage;
