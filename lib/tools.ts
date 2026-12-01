/** Free calculators. Sources: Mifflin-St Jeor (BMR), standard activity multipliers (TDEE),
 *  Morton 2018 (protein), WHO 2004 Asian action points (BMI), NICE NG246 (waist-to-height). */

export type Sex = 'male' | 'female';
export const ACTIVITY = [1.2, 1.375, 1.55, 1.725, 1.9] as const;
export type Activity = (typeof ACTIVITY)[number];

function check(name: string, v: number, min: number, max: number) {
  if (!Number.isFinite(v) || v < min || v > max) throw new RangeError(`${name} must be between ${min} and ${max}`);
}
const kg = (w: number) => check('Weight (kg)', w, 20, 400);
const cm = (h: number) => check('Height (cm)', h, 100, 250);
const round = (n: number, dp = 0) => Math.round(n * 10 ** dp) / 10 ** dp;

export function bmrMifflin(p: { sex: Sex; age: number; heightCm: number; weightKg: number }): number {
  check('Age', p.age, 15, 100);
  cm(p.heightCm);
  kg(p.weightKg);
  return 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === 'male' ? 5 : -161);
}

export function tdee(bmr: number, activity: Activity): number {
  if (!ACTIVITY.includes(activity)) throw new RangeError('Unknown activity level');
  return round(bmr * activity);
}

export function bmiSouthAsian(weightKg: number, heightCm: number): { bmi: number; band: 'underweight' | 'healthy' | 'increased' | 'high' } {
  kg(weightKg);
  cm(heightCm);
  const bmi = round(weightKg / (heightCm / 100) ** 2, 2);
  const band = bmi < 18.5 ? 'underweight' : bmi < 23 ? 'healthy' : bmi < 27.5 ? 'increased' : 'high';
  return { bmi, band };
}

export function waistToHeight(waistCm: number, heightCm: number): { ratio: number; band: 'healthy' | 'raised' | 'high' } {
  check('Waist (cm)', waistCm, 30, 250);
  cm(heightCm);
  const ratio = round(waistCm / heightCm, 2);
  return { ratio, band: ratio < 0.5 ? 'healthy' : ratio < 0.6 ? 'raised' : 'high' };
}

/** Grams of protein a day. Above BMI 27.5, uses the weight at BMI 24.9 for that height. */
export function proteinRange(p: { weightKg: number; heightCm: number; trains: boolean }): { target: number; min: number; max: number } {
  kg(p.weightKg);
  cm(p.heightCm);
  const m2 = (p.heightCm / 100) ** 2;
  const ref = p.weightKg / m2 >= 27.5 ? 24.9 * m2 : p.weightKg;
  const [min, target, max] = p.trains ? [1.2, 1.6, 2.2] : [0.8, 1.2, 1.6];
  return { target: round(target * ref), min: round(min * ref), max: round(max * ref) };
}
