import { formatDate } from '@/lib/format';
import type { Page } from '@/lib/types';

/** "Reviewed by ..." line for medical pages. Shown only when a review date exists. */
export default function ReviewStamp({ page }: { page: Page }) {
  const last = formatDate(page.reviewedAt);
  if (!last || page.kind === 'tool') return null;
  const next = formatDate(page.nextReviewAt);
  return (
    <p className="review-stamp num" data-review-stamp>
      Reviewed by {page.reviewedBy ?? 'Dr. Abdur Rehman Khan'} · Last reviewed {last}
      {next ? <> · Next review {next}</> : null}
    </p>
  );
}
