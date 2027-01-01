import { CenterHome } from '@/components/home/center-home';
import { LeftHome } from '@/components/home/left-home';
import { RightHome } from '@/components/home/right-home';
import { getCategoriesNameData, getNewsDataByCategoryId } from '@/lib/data';
import { Suspense } from 'react';

async function CategoryIdPageContent({ params }) {
  const { id } = await params;
  // console.log(id);

  // lib functions
  const categoriesNameData = await getCategoriesNameData();
  // console.log(categoriesNameData);
  const newsDataByCategoryId = await getNewsDataByCategoryId(id);
  // console.log(newsDataByCategoryId);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="col-span-1 lg:col-span-3">
          <LeftHome categoriesNameData={categoriesNameData} activeId={id}></LeftHome>
        </div>
        <div className="col-span-1 lg:col-span-6">
          <CenterHome newsDataByCategoryId={newsDataByCategoryId}></CenterHome>
        </div>
        <div className="col-span-1 lg:col-span-3">
          <RightHome></RightHome>
        </div>
      </div>
    </>
  );
}

export default function CategoryIdPage({ params }) {
  return (
    <>
      <Suspense fallback={<p>news category data loading...</p>}>
        <CategoryIdPageContent params={params}></CategoryIdPageContent>
      </Suspense>
    </>
  );
}
