'use client';
import Image from 'next/image';

interface Props {
  src: string;
  alt: string;
}

export default function ProductImage({ src, alt }: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      width={700}
      height={700}
      style={{ objectFit: 'contain', width: '100%', height: '100%', padding: '1rem' }}
      onError={(e) => { (e.target as HTMLImageElement).src = '/images/products/placeholder.jpg'; }}
    />
  );
}
