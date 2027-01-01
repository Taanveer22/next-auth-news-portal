'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Navlink = ({ href, children }) => {
  const pathname = usePathname();
  //   console.log(pathname);

  const isActive = href === pathname;

  return (
    <>
      <Link href={href} className={`${isActive ? 'bg-green-500 px-2 py-1' : ''}`}>
        {children}
      </Link>
    </>
  );
};
