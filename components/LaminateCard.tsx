import Image from 'next/image';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';
import { Laminate } from '@/types/laminate';

interface LaminateCardProps {
  laminate: Laminate;
}

export default function LaminateCard({ laminate }: LaminateCardProps) {
  return (
    <div className="card group h-full flex flex-col">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={laminate.image}
          alt={laminate.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-medium">
          {laminate.brand}
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="text-lg font-bold mb-1">{laminate.name}</h3>
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400 mr-1">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className={i < laminate.rating ? 'text-yellow-400' : 'text-gray-300'} />
            ))}
          </div>
          <span className="text-sm text-gray-600">{laminate.rating.toFixed(1)}</span>
        </div>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{laminate.description}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {laminate.colors.map((color) => (
            <span 
              key={color} 
              className="inline-block px-2 py-1 bg-gray-100 text-xs rounded-full"
            >
              {color}
            </span>
          ))}
        </div>
        <div className="mt-auto">
          <Link href={`/laminate/${laminate.id}`} className="btn-primary w-full text-center">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
} 