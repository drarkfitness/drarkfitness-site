export type ToolSlug = 'tdee' | 'bmr' | 'protein' | 'bmi' | 'waist-to-height';

export interface ToolInfo { slug: ToolSlug; name: string; title: string; description: string; intro: string; source: { label: string; href?: string } }

export const TOOLS: ToolInfo[] = [
  {
    slug: 'tdee', name: 'TDEE calculator', title: 'TDEE calculator: calories you use in a day',
    description: 'Estimate how many calories your body uses in a day (TDEE) from your age, height, weight and activity.',
    intro: 'TDEE is the energy your body uses in a full day, including movement. Eating a little less than this, week after week, is how fat comes off.',
    source: { label: 'Mifflin-St Jeor equation with standard activity multipliers' },
  },
  {
    slug: 'bmr', name: 'BMR calculator', title: 'BMR calculator: calories you use at rest',
    description: 'Estimate how many calories your body uses at rest (BMR) with the Mifflin-St Jeor equation.',
    intro: 'BMR is the energy your body uses at complete rest: breathing, heartbeat and keeping you warm.',
    source: { label: 'Mifflin-St Jeor equation' },
  },
  {
    slug: 'protein', name: 'Protein calculator', title: 'Protein calculator: how much protein you need',
    description: 'Work out a daily protein target for fat loss and muscle, based on your weight and whether you train.',
    intro: 'Enough protein helps you keep muscle while you lose fat, and keeps you fuller on fewer calories.',
    source: { label: 'Morton and others, Br J Sports Med 2018', href: 'https://doi.org/10.1136/bjsports-2017-097608' },
  },
  {
    slug: 'bmi', name: 'BMI with South Asian limits', title: 'BMI calculator with South Asian limits',
    description: 'Check your BMI against the lower limits doctors use for South Asians: 23 for increased risk and 27.5 for high risk.',
    intro: 'South Asians carry more health risk at a lower weight than Western charts assume, so doctors use lower BMI limits for us.',
    source: { label: 'WHO Expert Consultation, Lancet 2004', href: 'https://doi.org/10.1016/S0140-6736(03)15268-3' },
  },
  {
    slug: 'waist-to-height', name: 'Waist-to-height ratio', title: 'Waist-to-height ratio calculator',
    description: 'Check your belly fat risk with your waist-to-height ratio. Keep your waist to less than half your height.',
    intro: 'Your waist says more about belly fat than your weight does. A simple rule: keep your waist to less than half your height.',
    source: { label: 'NICE guideline NG246', href: 'https://www.nice.org.uk/guidance/NG246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity' },
  },
];

export const toolBySlug = (slug: string) => TOOLS.find((t) => t.slug === slug);
