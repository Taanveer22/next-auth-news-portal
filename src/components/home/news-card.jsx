import { Button, Card } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';

export const NewsCard = ({ item }) => {
  //   console.log(item);
  const { _id, title, image_url, author } = item;
  return (
    <>
      <Card className="w-full space-y-2">
        <Image
          src={image_url}
          width={400}
          height={200}
          alt="news card"
          className="rounded-xl object-cover"
        />
        <Card.Header>
          <Card.Title>{title}</Card.Title>
          <Card.Description>{author?.published_date}</Card.Description>
        </Card.Header>
        <Card.Footer>
          <Link href={`/news/${_id}`}>
            <Button variant="tertiary">Read more</Button>
          </Link>
        </Card.Footer>
      </Card>
    </>
  );
};
