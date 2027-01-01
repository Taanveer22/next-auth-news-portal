import Link from 'next/link';

export const LeftHome = ({ categoriesNameData, activeId }) => {
  //   console.log(categoriesNameData);

  return (
    <>
      <h1 className="text-xl font-semibold mb-4">All Categories</h1>

      <ul className="flex flex-col gap-3">
        {categoriesNameData.map((item) => (
          <li
            key={item?.category_id}
            className={`${activeId === item?.category_id && 'bg-gray-400'}`}
          >
            <Link href={`/category/${item?.category_id}`} className="block p-2">
              {item?.category_name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};
