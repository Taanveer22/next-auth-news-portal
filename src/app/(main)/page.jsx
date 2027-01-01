import { redirect } from 'next/navigation';

const defaultCategoryId = '01';

export default function Home() {
  redirect(`/category/${defaultCategoryId}`);
}
