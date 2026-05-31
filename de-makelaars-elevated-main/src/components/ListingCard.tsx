import { fmtPrice, type Listing } from "@/lib/listings";
import { BedDouble, Bath, Maximize2 } from "lucide-react";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl hover-zoom bg-secondary">
        <img
          src={listing.image}
          alt={listing.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="text-eyebrow px-3 py-1.5 rounded-full glass text-foreground">
            {listing.status}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="glass rounded-xl px-4 py-2.5">
            <div className="text-eyebrow text-foreground/60">Vraagprijs</div>
            <div className="font-serif text-lg text-foreground">{fmtPrice(listing.price)}</div>
          </div>
        </div>
      </div>
      <div className="pt-5">
        <h3 className="font-serif text-2xl text-foreground">{listing.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{listing.address} · {listing.city}</p>
        <div className="mt-4 flex items-center gap-5 text-sm text-foreground/70">
          <span className="flex items-center gap-1.5"><BedDouble size={15} />{listing.beds}</span>
          <span className="flex items-center gap-1.5"><Bath size={15} />{listing.baths}</span>
          <span className="flex items-center gap-1.5"><Maximize2 size={14} />{listing.area} m²</span>
        </div>
      </div>
    </article>
  );
}
