import { ADS_CONFIG } from '../config/site';

interface AdSlotProps {
  slot?: string;
  format?: 'horizontal' | 'vertical' | 'rectangle';
}

export default function AdSlot({ slot: _slot, format = 'horizontal' }: AdSlotProps) {
  if (!ADS_CONFIG.enabled) {
    return null; // No ad rendered when ads are disabled
  }

  const heights = {
    horizontal: '90px',
    vertical: '250px',
    rectangle: '250px',
  };

  return (
    <div 
      className="ad-slot"
      style={{ minHeight: heights[format] }}
      aria-label="Advertisement"
      role="complementary"
    >
      {/* AdSense code will be inserted here when enabled */}
      {/* Example: <ins className="adsbygoogle" data-ad-client={ADS_CONFIG.adSenseClientId} data-ad-slot={slot} /> */}
    </div>
  );
}
