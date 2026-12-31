import { Navbar } from '@/components/navbar';

export default function AuthLayout({ children }) {
  return (
    <>
      <Navbar></Navbar>
      <main>{children}</main>
    </>
  );
}
