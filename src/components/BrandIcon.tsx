import { CalendarDays, MessageSquareMore, Star, Sparkles, ClipboardList } from 'lucide-react';
import { SiMessenger, SiInstagram, SiWhatsapp, SiGoogle, SiShopify, SiMeta } from 'react-icons/si';
export function BrandIcon({ brand, className = '' }: { brand: string; className?: string }) {
  const cls = `brand-icon ${className}`;
  if (brand === 'whatsapp') return <SiWhatsapp className={`${cls} brand-whatsapp`} aria-hidden />;
  if (brand === 'instagram') return <SiInstagram className={`${cls} brand-instagram`} aria-hidden />;
  if (brand === 'messenger') return <SiMessenger className={`${cls} brand-messenger`} aria-hidden />;
  if (brand === 'meta') return <SiMeta className={`${cls} brand-meta`} aria-hidden />;
  if (brand === 'google') return <SiGoogle className={`${cls} brand-google`} aria-hidden />;
  if (brand === 'shopify') return <SiShopify className={`${cls} brand-shopify`} aria-hidden />;
  if (brand === 'calendar') return <CalendarDays className={`${cls} brand-calendar`} aria-hidden />;
  if (brand === 'rcs') return <MessageSquareMore className={`${cls} brand-rcs`} aria-hidden />;
  if (brand === 'ai-store') return <Sparkles className={`${cls} brand-ai-store`} aria-hidden />;
  if (brand === 'form-builder') return <ClipboardList className={`${cls} brand-form-builder`} aria-hidden />;
  if (brand === 'tally') return <img src="/tallyprime-mark.svg" alt="" className={`${cls} brand-tally`} aria-hidden="true" />;
  return <Star className={cls} aria-hidden />;
}


