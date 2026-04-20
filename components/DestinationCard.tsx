import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Star } from 'lucide-react';

interface DestinationCardProps {
  id: string;
  title: string;
  location: string;
  imageUrl?: string;
  price: string | number;
  duration: string;
}

export default function DestinationCard({ id, title, location, imageUrl, price, duration }: DestinationCardProps) {
  const displayImage = imageUrl || `https://picsum.photos/seed/${id}/800/600`;
  
  return (
    <Link href={`/destinations/${id}`} className="group block h-full">
      <div className="bg-white rounded-[24px] overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-slate-100 flex flex-col h-full">
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
          <Image
            src={displayImage}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 text-teal-600 text-sm font-medium mb-2">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 leading-tight mb-4 group-hover:text-teal-600 transition-colors line-clamp-2">
            {title}
          </h3>

          <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <Clock className="w-4 h-4" />
              <span>{duration}</span>
            </div>
            
            <div className="text-right">
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Starts from</p>
              <p className="text-lg font-bold text-slate-900">₹{price.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
