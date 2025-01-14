import { CatalogEditContainer } from './containers/catalog-edit.container';

export async function generateStaticParams() {
  return [];
}
const CatalogEditPage = () => {
  return <CatalogEditContainer />;
};

export default CatalogEditPage;
