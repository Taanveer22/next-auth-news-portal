import { Header } from '@/components/header';
import { Navbar } from '@/components/navbar';

export default function MainLayout({ children }) {
  return (
    <>
      <Header></Header>
      <Navbar></Navbar>
      <main>{children}</main>
    </>
  );
}
