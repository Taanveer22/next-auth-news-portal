'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';

// child component
const Activelink = ({ href, children }) => {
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

// parent component
export const Navlink = ({ href, children }) => {
  return (
    <>
      <Suspense fallback={<Link href={href}>{children}</Link>}>
        <Activelink href={href}>{children}</Activelink>
      </Suspense>
    </>
  );
};
