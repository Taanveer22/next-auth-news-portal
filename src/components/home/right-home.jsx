import { Button } from '@heroui/react';
import { Icon } from '@iconify/react';

export const RightHome = () => {
  return (
    <>
      <h1 className="text-xl font-semibold mb-4">Login with</h1>
      <div className="flex w-full flex-col gap-3">
        <Button className="w-full" variant="tertiary">
          <Icon icon="devicon:google" />
          Sign in with Google
        </Button>
        <Button className="w-full" variant="tertiary">
          <Icon icon="mdi:github" />
          Sign in with GitHub
        </Button>
      </div>
    </>
  );
};
