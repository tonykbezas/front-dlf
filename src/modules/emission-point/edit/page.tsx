import { EmissionPointEditContainer } from './containers/emission-point-edit.container';

export async function generateStaticParams() {
  return [];
}

const EmissionPointEditPage = () => {
  return <EmissionPointEditContainer />;
};

export default EmissionPointEditPage;
