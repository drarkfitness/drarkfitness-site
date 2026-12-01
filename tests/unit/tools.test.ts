import { describe, it, expect } from 'vitest';
import { bmrMifflin, tdee, proteinRange, bmiSouthAsian, waistToHeight } from '@/lib/tools';

describe('bmrMifflin', () => {
  it('men: 10w + 6.25h - 5a + 5', () => expect(bmrMifflin({ sex: 'male', age: 30, heightCm: 180, weightKg: 80 })).toBe(1780));
  it('women: 10w + 6.25h - 5a - 161', () => expect(bmrMifflin({ sex: 'female', age: 30, heightCm: 165, weightKg: 60 })).toBe(1320.25));
});

describe('tdee', () => {
  it('multiplies BMR by the activity level', () => expect(tdee(1780, 1.55)).toBe(2759));
});

describe('bmiSouthAsian', () => {
  it('22.86 is healthy', () => expect(bmiSouthAsian(70, 175)).toEqual({ bmi: 22.86, band: 'healthy' }));
  it('23.0 is increased risk', () => expect(bmiSouthAsian(66.47, 170).band).toBe('increased'));
  it('27.5 is high risk', () => expect(bmiSouthAsian(79.48, 170).band).toBe('high'));
  it('under 18.5 is underweight', () => expect(bmiSouthAsian(50, 170).band).toBe('underweight'));
});

describe('waistToHeight', () => {
  it('0.5 is raised', () => expect(waistToHeight(85, 170)).toEqual({ ratio: 0.5, band: 'raised' }));
  it('0.49 is healthy', () => expect(waistToHeight(83.3, 170).band).toBe('healthy'));
  it('0.6 is high', () => expect(waistToHeight(102, 170).band).toBe('high'));
});

describe('proteinRange', () => {
  it('training adults: 1.6 g/kg target, 1.2 to 2.2 range', () =>
    expect(proteinRange({ weightKg: 80, heightCm: 180, trains: true })).toEqual({ target: 128, min: 96, max: 176 }));
  it('adults who do not train: from 0.8 g/kg', () => expect(proteinRange({ weightKg: 80, heightCm: 180, trains: false }).min).toBe(64));
  it('with BMI 27.5 or more, uses the weight at BMI 24.9 for that height', () =>
    // 24.9 x 1.7^2 = 71.96 kg
    expect(proteinRange({ weightKg: 100, heightCm: 170, trains: true })).toEqual({ target: 115, min: 86, max: 158 }));
});

describe('invalid input', () => {
  it.each([
    () => bmrMifflin({ sex: 'male', age: 0, heightCm: 180, weightKg: 80 }),
    () => bmrMifflin({ sex: 'male', age: 30, heightCm: 99, weightKg: 80 }),
    () => bmiSouthAsian(-1, 170),
    () => bmiSouthAsian(70, 251),
    () => waistToHeight(0, 170),
    () => proteinRange({ weightKg: 0, heightCm: 170, trains: true }),
    () => tdee(1780, 2 as never),
  ])('throws a RangeError', (fn) => expect(fn).toThrow(RangeError));
});
