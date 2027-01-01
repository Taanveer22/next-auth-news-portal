export async function getCategoriesNameData() {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/categories`);
  const data = await res.json();
  const categoriesNameData = data.data.news_category;
  return categoriesNameData;
}

export async function getNewsDataByCategoryId(id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${id}`);
  const data = await res.json();
  const newsDataByCategoryId = data.data;
  return newsDataByCategoryId;
}

export async function getNewsDetailsById(id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/${id}`);
  const data = await res.json();
  const newsDetailsDataById = data.data[0];
  return newsDetailsDataById;
}
