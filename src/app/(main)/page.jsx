'use cache';
import { CenterHome } from '@/components/home/center-home';
import { LeftHome } from '@/components/home/left-home';
import { RightHome } from '@/components/home/right-home';

export default async function Home() {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/categories`);
  const data = await res.json();
  const allCategoriesData = data.data.news_category;
  // console.log(data.data.news_category);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="col-span-1 lg:col-span-3">
        <LeftHome allCategoriesData={allCategoriesData} activeId={'2'}></LeftHome>
      </div>
      <div className="bg-green-500 col-span-1 lg:col-span-6">
        <CenterHome></CenterHome>
      </div>
      <div className="col-span-1 lg:col-span-3">
        <RightHome></RightHome>
      </div>
    </div>
  );
}
