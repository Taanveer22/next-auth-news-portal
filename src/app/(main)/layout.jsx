import { Header } from '@/components/header';
import { Navbar } from '@/components/navbar';
import { Suspense } from 'react';

export default function MainLayout({ children }) {
  return (
    <>
      <Suspense fallback={<p>loading...</p>}>
        <section className="my-12">
          <Header></Header>
        </section>
      </Suspense>
      <Navbar></Navbar>
      <main>{children}</main>
    </>
  );
}
