import { Suspense } from 'react';

async function NewsIdPageContent({ params }) {
  const { id } = await params;
  return <>news id : {id}</>;
}

export default function NewsIdPage({ params }) {
  return (
    <>
      <Suspense fallback={<p>news details data laoding...</p>}>
        <NewsIdPageContent params={params}></NewsIdPageContent>
      </Suspense>
    </>
  );
}
