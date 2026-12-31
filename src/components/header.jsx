import logo from '@/assets/logo.png';
import { format } from 'date-fns';
import { io } from 'next/cache';
import Image from 'next/image';

export const Header = async () => {
  await io();
  const currentDate = format(new Date(), 'EEEE, MMMM d, yyyy');

  return (
    <>
      <div className="flex justify-center items-center">
        <div className="space-y-3 text-center">
          <Image src={logo} width={400} height={200} alt="logo" />
          <h1>Journalism Without Fear or Favour</h1>
          <p>{currentDate}</p>
        </div>
      </div>
    </>
  );
};
