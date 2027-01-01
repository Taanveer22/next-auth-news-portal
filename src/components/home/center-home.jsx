import { NewsCard } from '@/components/home/news-card';

export const CenterHome = ({ newsDataByCategoryId }) => {
  // console.log(newsDataByCategoryId);

  return (
    <>
      <h1 className="text-xl font-semibold mb-4">All News</h1>
      <div className="flex flex-col gap-3">
        {newsDataByCategoryId.length > 0 ? (
          newsDataByCategoryId.map((item) => <NewsCard key={item?._id} item={item}></NewsCard>)
        ) : (
          <h1 className="text-2xl font-semibold text-red-500">No news found</h1>
        )}
      </div>
    </>
  );
};
