'use client';
import { Navlink } from '@/components/navlink';
import { Button } from '@heroui/react';
import Link from 'next/link';
import { useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoClose } from 'react-icons/io5';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = (
    <>
      <li>
        <Navlink href="/">Home</Navlink>
      </li>
      <li>
        <Navlink href="/about">About</Navlink>
      </li>
      <li>
        <Navlink href="/career">Career</Navlink>
      </li>
    </>
  );

  return (
    <>
      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center h-16 px-6">
          {/*left: menu */}
          <div>
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <IoClose className="h-6 w-6" />
              ) : (
                <GiHamburgerMenu className="h-6 w-6" />
              )}
            </button>
          </div>
          {/* center: navigation */}
          <ul onClick={() => setIsMenuOpen(false)} className="hidden gap-4 md:flex">
            {links}
          </ul>

          {/* right: login */}
          <div className="col-start-3 flex gap-3 justify-end">
            <Link href="/login">
              <Button size="sm" variant="primary">
                login
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" variant="primary">
                signup
              </Button>
            </Link>
          </div>
        </header>
        {isMenuOpen && (
          <div className="border-t border-separator md:hidden">
            <ul className="flex flex-col gap-2 p-4">{links}</ul>
          </div>
        )}
      </nav>
    </>
  );
};
