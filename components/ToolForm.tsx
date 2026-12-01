'use client';

import { useState, type FormEvent } from 'react';
import WhatsAppLink from './WhatsAppLink';
import { ACTIVITY, bmiSouthAsian, bmrMifflin, proteinRange, tdee, waistToHeight, type Activity, type Sex } from '@/lib/tools';
import type { ToolSlug } from '@/lib/tool-pages';
import { track } from '@/lib/track';

const ACTIVITY_LABEL: Record<Activity, string> = {
  1.2: 'Desk job, little exercise',
  1.375: 'Light exercise 1 to 3 days a week',
  1.55: 'Moderate exercise 3 to 5 days a week',
  1.725: 'Hard exercise 6 to 7 days a week',
  1.9: 'Very hard exercise or a physical job',
};

const BMI_TEXT = {
  underweight: 'This is below the healthy range.',
  healthy: 'This is in the healthy range for South Asians (18.5 to 22.9).',
  increased: 'This is in the increased-risk range for South Asians (23 to 27.4).',
  high: 'This is in the high-risk range for South Asians (27.5 and above).',
};
const WHTR_TEXT = {
  healthy: 'Your waist is less than half your height. Keep it there.',
  raised: 'This means more belly fat and a raised health risk (0.5 to 0.59).',
  high: 'This means a high level of belly fat and a higher health risk (0.6 and above).',
};

const num = (f: FormData, k: string) => Number(f.get(k));

function Field({ name, label, min, max, step = 'any' }: { name: string; label: string; min: number; max: number; step?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input name={name} type="number" inputMode="decimal" min={min} max={max} step={step} required aria-label={label} />
    </label>
  );
}

export default function ToolForm({ tool, whatsapp }: { tool: ToolSlug; whatsapp: string }) {
  const [result, setResult] = useState<React.ReactNode>(null);
  const [error, setError] = useState<string | null>(null);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    try {
      const sex = (f.get('sex') as Sex) ?? 'male';
      let out: React.ReactNode;
      if (tool === 'bmr' || tool === 'tdee') {
        const bmr = bmrMifflin({ sex, age: num(f, 'age'), heightCm: num(f, 'height'), weightKg: num(f, 'weight') });
        if (tool === 'bmr') {
          out = <p>Your body uses about <strong className="num">{Math.round(bmr).toLocaleString('en-US')} calories</strong> a day at rest.</p>;
        } else {
          const t = tdee(bmr, Number(f.get('activity')) as Activity);
          out = (
            <p>
              You use about <strong className="num">{t.toLocaleString('en-US')} calories</strong> a day. Eating this much keeps your weight the
              same; eating a little less, steadily, is how fat comes off.
            </p>
          );
        }
      } else if (tool === 'protein') {
        const p = proteinRange({ weightKg: num(f, 'weight'), heightCm: num(f, 'height'), trains: f.get('trains') === 'yes' });
        out = (
          <p>
            Aim for about <strong className="num">{p.target} g of protein a day</strong>, anywhere from {p.min} g to {p.max} g. Spread it across your
            meals: daal, eggs, chicken, fish, yogurt, chana and paneer all count.
          </p>
        );
      } else if (tool === 'bmi') {
        const b = bmiSouthAsian(num(f, 'weight'), num(f, 'height'));
        out = <p>Your BMI is <strong className="num">{b.bmi.toFixed(2)}</strong>. {BMI_TEXT[b.band]}</p>;
      } else {
        const w = waistToHeight(num(f, 'waist'), num(f, 'height'));
        out = <p>Your waist-to-height ratio is <strong className="num">{w.ratio.toFixed(2)}</strong>. {WHTR_TEXT[w.band]}</p>;
      }
      setError(null);
      setResult(out);
      track('tool_use');
    } catch (err) {
      setResult(null);
      setError(err instanceof RangeError ? err.message : 'Please check your numbers.');
    }
  }

  const needsSexAge = tool === 'bmr' || tool === 'tdee';
  return (
    <div className="tool">
      <form onSubmit={submit} noValidate>
        {needsSexAge && (
          <fieldset className="field">
            <legend>Sex</legend>
            <label><input type="radio" name="sex" value="male" defaultChecked /> Male</label>
            <label><input type="radio" name="sex" value="female" /> Female</label>
          </fieldset>
        )}
        {needsSexAge && <Field name="age" label="Age (years)" min={15} max={100} step="1" />}
        {tool === 'waist-to-height' && <Field name="waist" label="Waist (cm)" min={30} max={250} />}
        <Field name="height" label="Height (cm)" min={100} max={250} />
        {tool !== 'waist-to-height' && <Field name="weight" label="Weight (kg)" min={20} max={400} />}
        {tool === 'tdee' && (
          <label className="field">
            <span>Activity</span>
            <select name="activity" defaultValue="1.375">
              {ACTIVITY.map((a) => <option key={a} value={a}>{ACTIVITY_LABEL[a]}</option>)}
            </select>
          </label>
        )}
        {tool === 'protein' && (
          <fieldset className="field">
            <legend>Do you do strength training?</legend>
            <label><input type="radio" name="trains" value="yes" defaultChecked /> Yes, or I am starting</label>
            <label><input type="radio" name="trains" value="no" /> No</label>
          </fieldset>
        )}
        <button type="submit" className="btn">Calculate</button>
      </form>
      {error && <p role="alert" className="tool-error">{error}</p>}
      {result && (
        <div className="tool-result" data-result aria-live="polite">
          {result}
          <p className="muted small">This is an estimate, not a diagnosis.</p>
          <p className="small"><WhatsAppLink number={whatsapp} variant="text">Want help with this? Message Dr. ARK.</WhatsAppLink></p>
        </div>
      )}
    </div>
  );
}
