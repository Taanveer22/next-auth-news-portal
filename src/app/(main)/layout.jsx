import { BreakingNews } from '@/components/breaking-news';
import { Header } from '@/components/header';
import { Navbar } from '@/components/navbar';
import { Suspense } from 'react';

export default function MainLayout({ children }) {
  return (
    <>
      <Suspense fallback={<p>loading...</p>}>
        <section className="mb-12">
          <Header></Header>
        </section>
      </Suspense>

      <section className="mb-12 max-w-7xl mx-auto">
        <BreakingNews></BreakingNews>
      </section>

      <section className="mb-12">
        <Navbar></Navbar>
      </section>

      <main>{children}</main>
    </>
  );
}
