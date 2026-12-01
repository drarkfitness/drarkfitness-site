/** Educational pages: content slug, the related page each one ends with. */
export const CONDITIONS = ['insulin-resistance', 'prediabetes', 'pcos', 'fatty-liver'] as const;

export const RELATED: Record<string, { href: string; label: string }> = {
  method: { href: '/program', label: 'The 16-Week Rebuild' },
  'glp-1': { href: '/method', label: 'The ARK Method' },
  condition: { href: '/method', label: 'The ARK Method' },
};
