import { memo } from 'react';
import type { Offer } from '../types';

interface OffersInfoProps {
  offers: Offer[];
}

/**
 * Offers info component - displays active offers
 * Memoized to prevent unnecessary re-renders
 */
export const OffersInfo = memo(({ offers }: OffersInfoProps) => {
  if (offers.length === 0) return null;

  return (
    <div className="offers-info">
      <h3>Active Offers</h3>
      <ul>
        {offers.map((offer, index) => (
          <li key={index}>{offer.description}</li>
        ))}
      </ul>
    </div>
  );
});

OffersInfo.displayName = 'OffersInfo';
