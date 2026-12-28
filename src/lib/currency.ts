/** Visitors whose IP address is in India see rupees; everyone else sees dollars. */
import { inRupees } from '@/lib/content';

let rupees = false;
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** Adds up [dollar price, how many] pairs and writes the total in the visitor's currency. */
export const money = (...items: [price: number, count: number][]) => {
  const total = items.reduce((sum, [price, count]) => sum + (rupees ? inRupees![price] : price) * count, 0);
  return rupees ? inr(total) : `$${total}`;
};

/** Cloudflare, which powermytutor.com runs through, answers this address with the country of the visitor's IP. */
async function country() {
  if (import.meta.env.DEV) return 'IN'; // there is no Cloudflare on localhost
  try {
    const known = sessionStorage.getItem('country');
    if (known) return known;
  } catch { /* storage is off */ }
  const reply = await fetch('/cdn-cgi/trace');
  const code = reply.ok ? (await reply.text()).match(/^loc=([A-Z]{2})$/m)?.[1] : undefined;
  try { if (code) sessionStorage.setItem('country', code); } catch { /* storage is off */ }
  return code;
}

const swap = (s: string) => s.replace(/\$(\d+)/g, (all, n) => (inRupees![n] ? inr(inRupees![n]) : all)).replace('US dollars', 'Indian rupees');

export async function localPrices() {
  if (!inRupees || (await country().catch(() => undefined)) !== 'IN') return;
  rupees = true;
  const texts = document.createTreeWalker(document.getElementById('main')!, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const text = texts.currentNode as Text;
    if (/\$\d|US dollars/.test(text.data) && !text.parentElement!.closest('script, style')) text.data = swap(text.data);
  }
  document.querySelectorAll<HTMLElement>('main [data-month]').forEach((el) => {
    el.dataset.month = swap(el.dataset.month!);
    el.dataset.year = swap(el.dataset.year!);
  });
  document.dispatchEvent(new Event('rupees'));
}
