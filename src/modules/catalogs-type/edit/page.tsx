import { CatalogTypeEditContainer } from './containers/catalog-type-edit.container';

export async function generateStaticParams() {
  return [];
}

const CatalogTypeEditPage = () => {
  return <CatalogTypeEditContainer />;
};

export default CatalogTypeEditPage;
