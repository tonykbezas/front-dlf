import { TransmitterEditContainer } from "./containers/transmitter-edit.container";

export async function generateStaticParams() {
  return [];
}

const TransmitterEditPage = () => {
  return <TransmitterEditContainer />;
};

export default TransmitterEditPage;
