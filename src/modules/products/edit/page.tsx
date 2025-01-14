import { ProductEditContainer } from "./containers/product-edit.container";

export async function generateStaticParams() {
  return [];
}

const ProductEditPage = () => {
  return <ProductEditContainer />;
};

export default ProductEditPage;
