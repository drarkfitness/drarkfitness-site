-- Method, condition and GLP-1 page drafts. Run after content_core.sql. Safe to run twice.
-- All start as 'pending'. Read each one in the admin's Pages tab and publish it when you are happy with it.
-- Sources are checked on PubMed (DOIs below). Change anything that does not match your clinical judgement.

insert into public.content (slug, title, description, kind, status, body_md) values
('method', 'The ARK Method', 'How Dr. ARK coaches insulin resistance and the problems that grow from it: lifestyle medicine first, a plan built on your life, and a weekly review in ARK OS.', 'page', 'pending', $md$
Most of the problems people come to me with grow from one root: insulin resistance. The ARK Method treats that root with lifestyle medicine, run on one system, ARK OS, so nothing depends on memory or motivation.

## Lifestyle comes first

Medical guidelines put food, activity, sleep and habit change first for insulin resistance, prediabetes, PCOS and fatty liver. In the Diabetes Prevention Program, lifestyle change lowered new cases of type 2 diabetes by 58%, compared with 31% for metformin. Medicine still matters, and your own doctor keeps your prescriptions. Lifestyle is the foundation it works on.

## Insulin resistance in plain words

Insulin moves sugar from your blood into your muscles and liver. When your body stops answering insulin properly, sugar stays higher, your body makes more insulin to keep up, and fat builds up around your belly and in your liver. Over years this can show up as prediabetes, type 2 diabetes, PCOS or fatty liver.

South Asians tend to develop it earlier and at a lower weight than Western charts expect, which is why doctors use lower BMI limits for Asian populations. We also tend to carry less muscle, and muscle is where your body uses most of the sugar from a meal.

## The weekly loop

1. **Assessment.** I read your history, medicines and reports, and we agree a goal in writing.
2. **Your plan.** Food built on the meals your family already cooks, and training three times a week at home or in a gym.
3. **Daily tracking in ARK OS.** Food, training, sleep and steps, in under two minutes.
4. **Weekly review.** I read your week, send you a voice note, and change the plan when your numbers stall.
5. **Your reports.** We look at your blood tests at the start and at the end, so you can see what changed inside.

## What we work on

- **Food.** Eating a little less than your body uses, built on roti, chawal, salan, daal and chai, with enough protein and fibre. Losing fat comes down to energy balance; the hard part is why that has been difficult for you, and that is what we fix.
- **Training.** Strength training to build and keep muscle, plus daily steps.
- **Sleep and stress.** Both change hunger and how your body handles sugar.
- **Habits.** Dawats, weekends, Ramadan, family meals and getting back on track after a bad week.

## What this is not

It is not a crash diet, a supplement plan or a replacement for your doctor. I do not prescribe or change medicines for coaching clients.

## Sources

- Knowler WC and others. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med, 2002. [doi:10.1056/NEJMoa012512](https://doi.org/10.1056/NEJMoa012512)
- WHO Expert Consultation. Appropriate body-mass index for Asian populations. Lancet, 2004. [doi:10.1016/S0140-6736(03)15268-3](https://doi.org/10.1016/S0140-6736(03)15268-3)
$md$),
('conditions/insulin-resistance', 'Insulin resistance', 'What insulin resistance is, the signs to look for, which tests to ask for, and what improves it, explained by a doctor.', 'condition', 'pending', $md$
Insulin resistance means your body does not respond to insulin as well as it should, so it has to make more insulin to keep your sugar normal. It often comes years before prediabetes or type 2 diabetes, and it is closely linked to PCOS and fatty liver.

## Signs to look for

- Your waist keeps growing, even if your weight looks normal
- Dark, velvety skin on the back of your neck or in your armpits
- Feeling sleepy or hungry soon after a meal
- Blood sugar or HbA1c slowly creeping up
- PCOS, or fatty liver found on a scan
- Diabetes in your parents or siblings

## Tests to ask your doctor about

- **HbA1c** and **fasting glucose**: your average and fasting sugar
- **Fasting insulin**, which with fasting glucose gives an insulin resistance score (HOMA-IR)
- **Lipid profile**: high triglycerides with low HDL often go with insulin resistance
- **Liver tests (ALT)**
- **Waist** measured at the belly button

## What improves it

- Losing belly fat by eating a little less than your body uses
- Strength training two to three times a week, because muscle uses sugar
- Walking, especially after meals
- Enough sleep
- Fewer sugary drinks and less fried food, without banning the foods you love

## How the Rebuild helps

We check your reports at the start, build a food and training plan around your life, track your days in ARK OS and adjust every week. At the end we repeat your tests so you can see what changed.

## When to see your doctor

If your HbA1c is 6.5% or higher, if you have symptoms such as strong thirst, passing a lot of urine or weight loss you cannot explain, or if you take medicine for sugar, keep your own doctor involved.

## Sources

- Knowler WC and others. N Engl J Med, 2002. [doi:10.1056/NEJMoa012512](https://doi.org/10.1056/NEJMoa012512)
- WHO Expert Consultation. Lancet, 2004. [doi:10.1016/S0140-6736(03)15268-3](https://doi.org/10.1016/S0140-6736(03)15268-3)
$md$),
('conditions/prediabetes', 'Prediabetes and type 2 diabetes', 'What prediabetes means, how lifestyle change lowers the risk of type 2 diabetes, and how coaching works alongside your doctor if you already have diabetes.', 'condition', 'pending', $md$
Prediabetes means your blood sugar is higher than normal but not yet in the diabetes range. It is a warning, and the best time to act.

## The numbers

Doctors commonly use these cut-offs from the American Diabetes Association:

| Test | Normal | Prediabetes | Diabetes |
| --- | --- | --- | --- |
| HbA1c | below 5.7% | 5.7% to 6.4% | 6.5% or higher |
| Fasting glucose | below 100 mg/dL | 100 to 125 mg/dL | 126 mg/dL or higher |

Your own doctor confirms any diagnosis.

## Lifestyle change lowers the risk

In the Diabetes Prevention Program, people with raised sugar who changed how they ate and moved had 58% fewer new cases of type 2 diabetes over about three years, compared with 31% fewer for metformin. That is why lifestyle comes first.

## If you already have type 2 diabetes

Coaching works alongside your doctor, not instead of them. As your food, activity and weight change, your sugar can come down, and your medicines may need adjusting. That decision is your doctor's. If you take insulin or tablets such as gliclazide or glimepiride, watch for low sugar (shaking, sweating, confusion) and tell your doctor.

## How the Rebuild helps

A food plan built on your usual meals, strength training, daily tracking in ARK OS, a weekly review, and your HbA1c checked at the start and the end.

## Sources

- Knowler WC and others. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med, 2002. [doi:10.1056/NEJMoa012512](https://doi.org/10.1056/NEJMoa012512)
- American Diabetes Association. Standards of Care in Diabetes, diagnosis section (current edition).
$md$),
('conditions/pcos', 'PCOS', 'How PCOS links to insulin resistance, why lifestyle comes first in the 2023 international guideline, and how coaching fits around your gynaecologist.', 'condition', 'pending', $md$
PCOS (polycystic ovary syndrome) is common, and many women with it also have insulin resistance. That is part of why losing weight can feel harder, and why food, training and sleep matter so much.

## Signs

- Irregular or missed periods
- Extra hair on the face or body, or acne
- Weight gain around the belly that is hard to shift
- Dark, velvety skin on the neck or armpits

Diagnosis is made by your doctor or gynaecologist.

## Lifestyle comes first

The 2023 international PCOS guideline keeps a healthy lifestyle at the centre of care, alongside emotional wellbeing and quality of life, and asks clinicians to be aware of weight stigma. Even modest weight loss can help cycles and metabolic health.

## No shaming

Many women with PCOS have been told to "just lose weight" with no help, sometimes unkindly. Here the conversation is private and practical: what you eat, how you train and what gets in the way.

## How the Rebuild helps

A food plan built on your family's food, strength training, daily tracking in ARK OS and a weekly review. Fertility treatment and medicines stay with your gynaecologist.

## Sources

- Teede HJ and others. Recommendations from the 2023 International Evidence-based Guideline for the Assessment and Management of Polycystic Ovary Syndrome. J Clin Endocrinol Metab, 2023. [doi:10.1210/clinem/dgad463](https://doi.org/10.1210/clinem/dgad463)
$md$),
('conditions/fatty-liver', 'Fatty liver', 'What fatty liver (MASLD) is, why it is linked to insulin resistance, and why lifestyle change and weight loss are the core of care.', 'condition', 'pending', $md$
Fatty liver means extra fat has built up in your liver. The newer name is MASLD, metabolic dysfunction-associated steatotic liver disease. It is often found by chance on an ultrasound or in a liver blood test, and it usually causes no symptoms at first.

## Why it happens

Fatty liver is closely linked to insulin resistance, belly fat, type 2 diabetes and high triglycerides. Alcohol makes it worse.

## What helps

Liver specialists' guidance (AASLD, 2023) puts lifestyle change and weight loss at the core of care: eating a little less than your body uses, being more active and avoiding alcohol. Your liver tests and scan are followed by your own doctor.

## When to see your doctor promptly

Yellow eyes or skin, dark urine, swelling of the belly or legs, or vomiting blood need urgent medical care.

## How the Rebuild helps

A food plan built on your usual meals, strength training and daily steps, tracking in ARK OS and a weekly review, with your liver tests checked at the start and the end.

## Sources

- Rinella ME and others. AASLD Practice Guidance on the clinical assessment and management of nonalcoholic fatty liver disease. Hepatology, 2023. [doi:10.1097/HEP.0000000000000323](https://doi.org/10.1097/HEP.0000000000000323)
$md$),
('glp-1', 'On Mounjaro or Ozempic', 'How to keep your muscle and your results on weight-loss injections like Mounjaro and Ozempic, and how to plan for coming off them.', 'condition', 'pending', $md$
These medicines work. Your own doctor handles the medicine and the dose. My job is everything around it, because two things often go wrong.

## You can lose muscle along with fat

When you eat much less, your body takes some of the shortfall from muscle unless you eat enough protein and train. You end up lighter but weaker, and less muscle means your body uses less energy every day.

## The weight can come back when you stop

If nothing about your eating and habits changed while you were on the medicine, there is little holding the result in place when appetite returns.

## What the plan does

- **A protein target you can actually hit** on a small appetite, using the food you have. A daily intake of about 1.6 g of protein per kg of body weight is where muscle gains level off in strength training studies.
- **Strength training from week one**, because muscle is kept by being used.
- **Meals adjusted for side effects** such as nausea, early fullness and constipation.
- **Progress measured properly:** waist, strength, and how you look and feel, not just the scale.
- **A plan for coming off**, so the habits are in place before appetite returns.

## Sources

- Morton RW and others. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength. Br J Sports Med, 2018. [doi:10.1136/bjsports-2017-097608](https://doi.org/10.1136/bjsports-2017-097608)
$md$)
on conflict (slug) do nothing;
