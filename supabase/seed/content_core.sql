-- Program and About page text, and the new site's questions.
-- Run after migrations/20261201_v2_website.sql. Safe to run twice.
-- Pages start as 'pending': publish them from the admin's Pages list after reading them.

insert into public.content (slug, title, description, kind, status, body_md) values
('program', 'The 16-Week Rebuild', 'Doctor-led lifestyle coaching for insulin resistance, prediabetes, PCOS and fatty liver. Everything the 16 weeks include, and how the guarantee works.', 'page', 'pending', $md$
## Who it is for

- Your sugar or HbA1c is borderline or high.
- You have insulin resistance, prediabetes or type 2 diabetes. We work alongside your own doctor.
- You have PCOS.
- A scan showed fatty liver.
- Belly fat that has not moved in years.
- Diabetes or heart disease runs in your family.
- You are on Mounjaro or Ozempic and want to keep your muscle and your results.

You don't need to be ill to start. You need to be ready to take it seriously.

## Who it is not for

- You want to lose ten kilos before a wedding next month.
- You are not willing to train.
- You won't log your day in the app.
- You want someone else to do it for you.

## What the 16 weeks include

- **Metabolic assessment by Dr. ARK.** Your history, medicines, reports, waist, blood pressure, sleep, stress and family history, read by a doctor.
- **Your reports, read by a doctor.** Blood tests at the start and the end where you need them: HbA1c, fasting sugar, lipids, liver and thyroid. You test at any lab near you, and every number is explained in plain words.
- **A plan built around your medicines.** Metformin, thyroid, blood pressure medicine and weight-loss injections are planned for. Your own doctor keeps your prescriptions.
- **Your food plan.** Built on roti, chawal, salan, daal and chai, with portions and swaps.
- **Your training plan.** Three sessions a week of about 40 minutes, at home or in a gym, with a video for every exercise.
- **Daily tracking in ARK OS.** Under two minutes a day for food, training, sleep and steps.
- **A weekly review.** I read your week, send you a voice note and change the plan when your numbers stall.
- **Habit and behaviour coaching.** Sleep, stress, eating when you are not hungry, and getting back on track after a bad week.
- **WhatsApp to Dr. ARK six days a week**, and a 1:1 video call every month.

## Guides included where useful

- **Family Kitchen Guide:** one pot for the whole family, and what to say when someone is hurt that you ate less.
- **Dawat and Shaadi Playbook:** how to eat at functions and still make progress that week.
- **Ramadan Plan:** sehri and iftar that protect your sugar and your progress.
- **GLP-1 Muscle Protection Protocol:** for anyone on Mounjaro or Ozempic, to keep muscle and plan for coming off.
- **Life After 16 Weeks plan:** how to hold your results, and the early warning signs to watch.

## How the 16 weeks run

1. **We talk on WhatsApp.** I tell you honestly whether this is right for you.
2. **Assessment and goal.** I read your history and reports, and we agree your goal in writing.
3. **Your plan.** Food and training built around your life.
4. **Every day you log, every week I review.** The plan changes when your numbers stall.
5. **Week 16.** We repeat your tests and check the result against your goal.

## The guarantee {#guarantee}

Follow at least 80% of your plan for 16 weeks. If you don't reach the goal we agree on at the start, you get your full fee back.

No one can honestly promise your body a number, so the goal is one we set together from your own history and reports.

1. Your goal is set on the first call and sent to you in writing on WhatsApp. It uses measures you control, such as waist, weight, strength and habits, alongside your report markers.
2. 80% is measured in ARK OS: tracking logged on at least 80% of days, at least 80% of planned workouts done, every weekly check-in sent, and the tests at the start and at week 16 done.
3. Claims are made in the 7 days after week 16. You send your week-16 results, I check them against your written goal and your ARK OS record, and I reply within 7 days.
4. There is no refund for any other reason, at any time.

## Payment

Pay in full, or in two parts: the first before you start and the second at week 4. In Pakistan, pay by bank transfer or Raast. From abroad, pay by bank transfer or a remittance app. We confirm the country you live in on WhatsApp before you pay. Blood tests are paid to the lab directly.

## Places

Each cohort has 8 places, because I read every log myself, and a fixed start date.

## After 16 weeks

You get a written plan for keeping your results and running it yourself. If you want lighter ongoing support, we talk about it near the end.
$md$),
('about', 'About Dr. ARK', 'Dr. Abdur Rehman Khan: a doctor who trained separately as a personal trainer and a nutrition coach.', 'page', 'pending', $md$
I am Dr. Abdur Rehman Khan. I got tired of meeting people too late.

In medicine you see the same story again and again: a man in his forties just told he is diabetic, a fatty liver found by accident on a scan, a first heart attack at the same age his father had one. The fifteen years before were there to see. The waist grew slowly, the sugar crept up in tests nobody followed, and the advice came once, in a hurry, with nobody to help.

A medical degree taught me about disease. So I trained separately as a personal trainer (NASM) and a nutrition coach (Precision Nutrition), to help people long before they need medicine.

## Why lifestyle comes first

Major medical guidelines put food, activity, sleep and habit change first for insulin resistance and the problems that grow from it. In the Diabetes Prevention Program, lifestyle change lowered new cases of type 2 diabetes by 58%, compared with 31% for metformin ([NEJM, 2002](https://doi.org/10.1056/NEJMoa012512)). Medicine still matters, and your own doctor keeps your prescriptions. Lifestyle is the foundation it works on.

## How I work

I take a small number of clients at a time and read everything myself. Coaching runs online from Peshawar, on the ARK OS app and WhatsApp, for clients in Pakistan and abroad.
$md$)
on conflict (slug) do nothing;

insert into public.faqs (question, answer, group_name, show_on_home, site_version, published, sort_order)
select * from (values
  ('How does the program work?', 'You get a food and training plan built around your life, log your day in the ARK OS app in under two minutes, and I review your week every week and change the plan when your numbers stall.', 'The program', true, 2::smallint, false, 1),
  ('How much time does it take?', 'About two minutes a day to log, plus three training sessions of around 40 minutes a week.', 'The program', true, 2::smallint, false, 2),
  ('Why sixteen weeks?', 'Sixteen weeks is long enough to see real change in the mirror and in your reports, and long enough for new habits to stop feeling like hard work.', 'The program', false, 2::smallint, false, 3),
  ('Which app do you use?', 'ARK OS, our own app. Your plan, workouts, daily logs and progress sit in one place.', 'The program', false, 2::smallint, false, 4),
  ('I have paid a coach before and it did not work.', 'Most coaching is one plan, sent once, with nobody checking whether something else was getting in the way. Here I read your logs every week and change the plan when your numbers stall.', 'The program', false, 2::smallint, false, 5),
  ('What happens after sixteen weeks?', 'You get a written plan for keeping your results and running it yourself. If you want lighter ongoing support, we talk about it near the end.', 'The program', false, 2::smallint, false, 6),
  ('Can I eat rice and roti?', 'Yes. Rice and roti did not make you gain weight. Eating more than your body uses did. We work out how much you can have and when to have it.', 'Food', true, 2::smallint, false, 7),
  ('Do I have to cook separately from my family?', 'No. The Family Kitchen Guide shows how one pot can work for everyone, with portion changes for you.', 'Food', false, 2::smallint, false, 8),
  ('What about dawats, weddings and Ramadan?', 'Your plan is built for them from the start. You get the Dawat and Shaadi Playbook and a Ramadan Plan.', 'Food', false, 2::smallint, false, 9),
  ('Do I need a gym?', 'No. Every session works at home or in a gym, and every exercise has a video.', 'Training', true, 2::smallint, false, 10),
  ('Can I build muscle and lose fat at the same time?', 'Yes, especially if you are new to proper training or coming back after a break. It needs enough protein, real strength training and a sensible calorie level, which is how the plan is built.', 'Training', false, 2::smallint, false, 11),
  ('Will you change my medicines?', 'No. Your own doctor keeps your prescriptions. Your plan is built around them, and I tell you what to discuss with your doctor as your numbers improve.', 'Medical', true, 2::smallint, false, 12),
  ('Do I need blood tests?', 'If you have recent reports, send them. If not, I give you a short list, and you can test at any lab near you, in Pakistan or abroad.', 'Medical', true, 2::smallint, false, 13),
  ('Is this for women too?', 'Yes. Most of the plan is the same for everyone. Training, calories, PCOS, periods and pregnancy history are all taken into account.', 'Medical', false, 2::smallint, false, 14),
  ('Does this replace my doctor?', 'No. This is lifestyle coaching led by a doctor. Your own doctor stays responsible for your diagnosis and treatment.', 'Medical', false, 2::smallint, false, 15),
  ('What does it cost?', '{price} for the full 16 weeks, or two payments. Blood tests are paid to the lab directly.', 'Price and payment', true, 2::smallint, false, 16),
  ('What if I do not get results?', 'If you follow at least 80% of the plan and miss the goal we agreed at the start, you get your full fee back.', 'Price and payment', true, 2::smallint, false, 17),
  ('How do I pay?', 'Bank transfer or Raast in Pakistan. From abroad, a bank transfer or a remittance app. We confirm the details on WhatsApp.', 'Price and payment', false, 2::smallint, false, 18),
  ('I live in the UK, UAE, Saudi Arabia or Canada. Can I do this?', 'Yes. Everything runs online. Blood tests can be done at any local lab and the results sent to me, your food plan is built around desi food wherever you buy it, and calls fit your time zone.', 'Living abroad', true, 2::smallint, false, 19)
) as v(question, answer, group_name, show_on_home, site_version, published, sort_order)
where not exists (select 1 from public.faqs where site_version = 2);
