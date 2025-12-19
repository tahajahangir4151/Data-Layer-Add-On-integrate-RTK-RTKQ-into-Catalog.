'use client';

import {
  useCreateProductMutation,
  useGetProductsQuery,
} from '@/store/api/productsApi';
import Link from 'next/link';

const ProductsPage = () => {
  const { data, isLoading, isError } = useGetProductsQuery();
  const [createProduct] = useCreateProductMutation();

  const addProduct = async () => {
    await createProduct({
      title: 'New Product',
      price: 100,
    });
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetching products...</p>;

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">All Products</h1>
      <button
        onClick={addProduct}
        className="mb-6 px-4 py-2 bg-blue-900 hover:bg-blue-500 cursor-pointer text-white rounded"
      >
        Add Product
      </button>
      <ul className="space-y-3">
        {data?.map((product) => (
          <li
            key={product.id}
            className="border p-4 rounded flex justify-between"
          >
            <span>{product.title}</span>
            <Link
              href={`/products/${product.id}`}
              className="text-blue-600 underline"
            >
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsPage;
