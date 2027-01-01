'use client';
import { Button } from '@heroui/react';
import { Marquee } from '@wethegit/react-marquee';
import '@wethegit/react-marquee/style.css';
import { useState } from 'react';

export const BreakingNews = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <>
      <div
        className="flex items-center gap-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <Button variant="danger" className="rounded-none">
          Latest
        </Button>
        <div className="overflow-hidden">
          <Marquee speed={100} playing={!isPaused}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate perspiciatis sed
            assumenda recusandae laudantium deserunt quidem sit animi optio culpa!
          </Marquee>
        </div>
      </div>
    </>
  );
};
