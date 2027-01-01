import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-red-500">
        <h2>Global Not Found</h2>
        <p>Could not find requested resource</p>
        <Link href="/">Return Home</Link>
      </div>
    </div>
  );
}
