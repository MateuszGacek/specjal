import { MapPin, Phone, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MobileStickyCTA = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#241815]/95 px-3 py-2 shadow-2xl backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <Link
          className="inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl bg-white/10 px-2 py-2 text-xs font-semibold text-white"
          to="/menu"
        >
          <Utensils aria-hidden="true" size={17} />
          Menu
        </Link>
        <a
          className="inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl bg-clay px-2 py-2 text-xs font-semibold text-white"
          href="tel:+48500365512"
        >
          <Phone aria-hidden="true" size={17} />
          Zadzwoń
        </a>
        <a
          className="inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl bg-white/10 px-2 py-2 text-xs font-semibold text-white"
          href="https://www.google.com/maps/search/?api=1&query=Ul.%20Stoja%C5%82owskiego%2044%2043-300%20Bielsko-Bia%C5%82a"
          rel="noreferrer"
          target="_blank"
        >
          <MapPin aria-hidden="true" size={17} />
          Trasa
        </a>
      </div>
    </div>
  );
};
