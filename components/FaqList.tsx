import { fillPrice } from '@/lib/format';
import type { Faq } from '@/lib/types';

export default function FaqList({ faqs, price }: { faqs: Faq[]; price: string }) {
  return (
    <div className="faq">
      {faqs.map((f) => (
        <details key={f.id}>
          <summary>{fillPrice(f.question, price)}</summary>
          <p>{fillPrice(f.answer, price)}</p>
        </details>
      ))}
    </div>
  );
}
