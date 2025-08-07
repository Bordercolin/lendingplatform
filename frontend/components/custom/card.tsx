// components/Card.js
import Image from 'next/image';

type CardProps = {
  imgSrc: string;
  description: string;
};

export default function Card({ imgSrc, description }: CardProps) {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg bg-white">
      {/* Image */}
      <div className="relative w-full h-64">
        <Image
          src={imgSrc}
          alt="Card Image"
          layout="fill"
          objectFit="cover"
          className="rounded-t-md"
        />
      </div>

      {/* Description */}
      <div className="px-6 py-4">
        <p className="text-gray-700 text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
