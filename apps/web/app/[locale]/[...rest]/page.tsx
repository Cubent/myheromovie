import { notFound } from 'next/navigation';

// Unknown paths under a language prefix get the translated 404.
export default function CatchAll() {
  notFound();
}
