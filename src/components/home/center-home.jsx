export const CenterHome = ({ newsDataByCategoryId }) => {
  // console.log(newsDataByCategoryId);

  return (
    <>
      <h1 className="text-xl font-semibold mb-4">All News</h1>
      <div className="flex flex-col gap-3">
        {newsDataByCategoryId.map((item) => (
          <p key={item?._id}>{item.title}</p>
        ))}
      </div>
    </>
  );
};
