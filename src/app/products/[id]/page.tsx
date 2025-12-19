'use client';

import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
} from '@/store/api/productsApi';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const productId = Number(id);

  const { data, isLoading } = useGetProductByIdQuery(productId);
  const [updateProduct] = useUpdateProductMutation();

  const [price, setPrice] = useState('');

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>No product found</p>;

  const updateHandler = async () => {
    await updateProduct({
      id: productId,
      data: { price: Number(price) },
    });
    setPrice('');
  };

  return (
    <div className="p-10">
      <h1 className="text-xl font-bold mb-4">{data.title}</h1>

      <Image src={data.image} alt={data.title} width={100} height={100} />

      <p className="mb-4 mt-4">Current Price: ${data.price}</p>

      <input
        type="number"
        placeholder="New price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="border p-2 mr-2"
      />

      <button
        onClick={updateHandler}
        className="px-4 py-2 bg-blue-900 hover:bg-blue-500  cursor-pointer text-white rounded"
      >
        Update Price
      </button>
    </div>
  );
}
