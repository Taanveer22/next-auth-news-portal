import { getNewsDetailsById } from '@/lib/data';
import { Button, Card } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';

export async function generateMetadata({ params }) {
  const { id } = await params;
  // console.log(params);
  // console.log(id);
  const news = await getNewsDetailsById(id);
  // console.log(news);
  return {
    title: news.title,
    description: news.details,
  };
}

async function NewsIdPageContent({ params }) {
  const { id } = await params;
  // console.log(id);
  const newsDetailsDataById = await getNewsDetailsById(id);
  // console.log(newsDetailsDataById);
  const { title, image_url, details, category_id } = newsDetailsDataById;

  return (
    <>
      <Card className="w-full items-stretch lg:flex-row">
        <div className="shrink-0 overflow-hidden rounded-2xl">
          <Image
            src={image_url}
            width={600}
            height={400}
            alt="news card details"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-3">
          <Card.Header className="space-y-3">
            <Card.Title className="">{title}</Card.Title>
            <Card.Description>{details}</Card.Description>
          </Card.Header>
          <Card.Footer className="">
            <Link href={`/category/${category_id}`}>
              <Button className="w-full sm:w-auto">All news in this category</Button>
            </Link>
          </Card.Footer>
        </div>
      </Card>
    </>
  );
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
