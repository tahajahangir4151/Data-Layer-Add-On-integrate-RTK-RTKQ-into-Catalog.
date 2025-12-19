import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>
        Project1: Data Layer Add-On — integrate RTK + RTKQ into Catalog:
        list/detail/create/update with cache & optimistic update.
      </h1>
      <Link href={'/products'}>
        <button
          style={{
            height: '50px',
            width: '120px',
            marginTop: '10px',
            backgroundColor: 'blue',
            cursor: 'pointer',
            border: 'none',
          }}
        >
          Get All Products
        </button>
      </Link>
    </div>
  );
}
