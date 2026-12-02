-- Dr. ARK website: page text and questions for the new identity (who I help, how I work, about, contact).
--
-- When to run: AFTER the new website is deployed, and AFTER migrations/20261202_identity.sql.
-- What it does: adds drafts for review only. Every page below arrives as pending, and every question
-- arrives switched off. Nothing goes live until Dr. ARK reads it and publishes it in the admin's Pages tab.
-- Safe to run twice. A page that is already live keeps its live copy: this file only changes the draft
-- text, so visitors keep seeing the live page until Dr. ARK publishes the new version.
-- Archived pages are left alone. Questions that already exist (same wording) are not added again.
--
-- Sources are the ones already checked on PubMed. Change anything that does not match your clinical judgement.

insert into public.content (slug, title, description, kind, status, body_md) values
('who-i-help', 'Who I help', 'The health problems Dr. ARK helps people work on through lifestyle coaching, alongside their own doctor.', 'page', 'pending', $md$
I help adults who want to lose fat and look after their metabolic health. Most are South Asian, living in Pakistan or abroad. Many have been told to "just lose weight" at some point, with no real help to do it.

I help people work on:

- fat loss, especially belly fat that has not moved in years
- metabolic health: waist, blood pressure, blood sugar and blood fats
- insulin resistance
- prediabetes and type 2 diabetes
- PCOS
- fatty liver
- life on a GLP-1 medicine such as Mounjaro or Ozempic, prescribed by your own doctor

You do not need a diagnosis to start. Many people come to me because their reports are slowly moving the wrong way, or because diabetes runs in the family.

My work is lifestyle coaching: food, activity, strength training, sleep and habits. I work alongside your own doctor. Your doctor makes the diagnosis and looks after your medicines. I help you change the daily things around them.

Each page below explains one problem in plain words, what lifestyle change can and cannot do, and when to see a doctor.
$md$),
('who-i-help/fat-loss', 'Fat loss', 'How fat loss works, why it has been hard for you, what lifestyle change can and cannot do, and when to see a doctor.', 'topic', 'pending', $md$
## What it is

Fat loss means losing body fat. That is different from losing weight on the scale, which also moves with water, salt, food in your gut and, for women, the monthly cycle. So I look at your waist, how your clothes fit and your strength as well as your weight.

To lose fat, your body has to use more energy than you eat, over weeks and months. Every diet that works does this in some way. Knowing it is easy. Doing it, week after week, is the hard part.

## Why it matters

Extra fat, mainly around the belly, raises the risk of type 2 diabetes, high blood pressure, heart disease and fatty liver.

South Asians tend to get these problems at a lower weight than Western charts expect. That is why doctors use lower BMI limits for Asian populations. A "normal" BMI does not always mean a healthy waist.

## What affects it

If eating less were simple, you would have done it already. What gets in the way is usually one of these:

- Sleep. Short or broken sleep makes you hungrier, and sweet food gets harder to refuse.
- Stress. Work, family and money worries change how and when you eat.
- Medicines. Some medicines can raise appetite or weight. Ask your own doctor before you change or stop any of them.
- Health problems. An underactive thyroid, PCOS, insulin resistance, joint pain or low mood can all make it harder.
- Your food setting. Chai with biscuits three times a day at the office, dawats, shaadis where dinner starts at eleven, Eid, and a mother who puts more roti on your plate.
- Muscle. With less muscle, your body uses less energy and handles sugar less well.

These do not change the rule of energy balance. They make it harder to keep to, and a plan that ignores them usually lasts a week or two.

## What lifestyle change can and cannot do

Steady changes to food, activity, strength training and sleep can lower body fat and waist size, and help you keep muscle while you lose fat. Because the habits are still there when the plan ends, you are more likely to keep the weight off.

Lifestyle change cannot choose where fat comes off. Sit-ups alone do not burn belly fat. It cannot make very fast weight loss safe or lasting, and the scale will not fall every week. Some weeks it stays flat even when you are doing everything right.

## When to see a doctor

See a doctor if:

- you are losing weight without trying
- you gain weight fast for no clear reason, or your legs or face swell
- you feel very tired and cold, or your periods change
- you take medicine for diabetes, blood pressure or mood and plan to change how you eat
- eating feels out of control, or you make yourself sick after meals

If your weight is very high or keeps harming your health, talk to your own doctor about every option, including medicines and surgery. Coaching can sit alongside any of them.

## How I help

I start with your history, your daily routine, your food, and any reports or medicines. Then we build a plan around the meals your family already cooks, with roti, chawal, daal, salan and chai, and portions and swaps you can keep up. You get strength training at home or in a gym, more walking, and help with sleep and stress.

You log your food, training, sleep and steps in the ARK OS app. I review your progress at regular check-ins and change the plan when it stalls. Dawats, travel and Ramadan are planned for, so one heavy dinner does not undo your week.

I do not diagnose, prescribe or change medicines. Your own doctor stays in charge of your medical care.

## Sources

- WHO Expert Consultation. Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies. Lancet, 2004. [doi:10.1016/S0140-6736(03)15268-3](https://doi.org/10.1016/S0140-6736(03)15268-3)
$md$),
('who-i-help/metabolic-health', 'Metabolic health', 'What metabolic health means, the numbers that show it, what affects it, and how lifestyle coaching helps alongside your own doctor.', 'topic', 'pending', $md$
## What it is

Metabolic health is how well your body handles the sugar and fat from your food. Doctors usually look at five things:

- your waist size
- your blood pressure
- your fasting blood sugar or HbA1c
- triglycerides, a type of fat in your blood
- HDL, the "good" cholesterol

When several of these move the wrong way together, doctors call it metabolic syndrome. You can have it at a normal weight, and you can feel completely well while it builds.

## Why it matters

Poor metabolic health raises the risk of type 2 diabetes, heart attack, stroke and fatty liver. These problems usually build quietly for years. Many people only find out when a routine test comes back high, or after a first heart attack.

South Asians tend to get these problems earlier, and at a lower weight, than Western charts expect. That is why doctors use lower BMI limits for Asian populations. We also tend to carry less muscle, and muscle is where your body uses much of the sugar from a meal.

## What affects it

- belly fat, including fat in and around the liver
- how much you move during the day, and whether you do strength training
- what and how much you eat, including sugary drinks, fried food and large portions of rice or roti
- sleep and stress
- smoking and alcohol
- family history, which you cannot change but should know about
- some medicines, which your own doctor can review with you

## What lifestyle change can and cannot do

Losing belly fat, building muscle, walking more and sleeping better can improve your waist, blood pressure, blood sugar and triglycerides. In the Diabetes Prevention Program, people with raised blood sugar who changed how they ate and moved had 58% fewer new cases of type 2 diabetes over about three years. Metformin lowered new cases by 31%.

Lifestyle change cannot remove your family history. It will not always bring every number into the normal range, and some people still need medicine for blood pressure, cholesterol or sugar. Needing medicine does not mean you failed. It works best on top of the same healthy habits.

## When to see a doctor

- Get your blood pressure, sugar and blood fats checked if you have not had them done recently, especially if diabetes or heart disease runs in your family.
- Ask your own doctor how often to repeat these tests.
- Keep your doctor in charge of any medicine for blood pressure, cholesterol or sugar.
- Get urgent help for chest pain, sudden shortness of breath, sudden weakness on one side of the body, or trouble speaking.

## How I help

I start with your history, your reports, your waist and your daily routine. If you have no recent reports, I tell you which tests are worth asking about.

Then we build a plan on the food you already eat, add strength training and more walking, and work on sleep and stress. You log your days in the ARK OS app. I review your progress at regular check-ins and adjust the plan. When you repeat your tests, I explain the numbers in plain words and what to take back to your doctor.

I do not diagnose, prescribe or change medicines. That stays with your own doctor.

## Sources

- Knowler WC and others. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med, 2002. [doi:10.1056/NEJMoa012512](https://doi.org/10.1056/NEJMoa012512)
- WHO Expert Consultation. Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies. Lancet, 2004. [doi:10.1016/S0140-6736(03)15268-3](https://doi.org/10.1016/S0140-6736(03)15268-3)
$md$),
('who-i-help/insulin-resistance', 'Insulin resistance', 'What insulin resistance is, the signs to look for, what lifestyle change can and cannot do, and which tests to ask your doctor about.', 'topic', 'pending', $md$
## What it is

Insulin moves sugar from your blood into your muscles and liver. With insulin resistance, your body stops answering insulin properly, so it has to make more insulin to keep your sugar normal. For years your sugar tests can look fine while this goes on in the background.

Over time, fat tends to build up around the belly and in the liver. Insulin resistance can then show up as prediabetes, type 2 diabetes, PCOS or fatty liver.

## Why it matters

It often comes years before prediabetes or type 2 diabetes, so spotting it early gives you the most room to act. South Asians tend to develop it earlier, and at a lower weight, than Western charts expect. We also tend to carry less muscle, and muscle is where your body uses much of the sugar from a meal.

Signs to look out for:

- a waist that keeps growing, even if your weight looks normal
- dark, velvety skin on the back of your neck or in your armpits
- feeling sleepy or hungry soon after a meal
- HbA1c or fasting sugar slowly creeping up
- PCOS, or fatty liver found on a scan
- diabetes in your parents, brothers or sisters

## What affects it

- belly fat and liver fat
- low muscle, and sitting for most of the day
- short sleep and long-term stress
- sugary drinks, mithai and large portions at most meals
- family history and age
- some medicines, such as steroid tablets

## What lifestyle change can and cannot do

These are the changes that help most:

- losing belly fat by eating a little less than your body uses
- strength training two to three times a week, because muscle uses sugar
- walking, especially after meals
- enough sleep
- fewer sugary drinks and less fried food, without banning the foods you love

Medical guidelines put these changes first. In the Diabetes Prevention Program, people with raised blood sugar who changed how they ate and moved had 58% fewer new cases of type 2 diabetes, compared with 31% fewer for metformin.

Lifestyle change cannot change your genes, and it does not work overnight. Some people need medicine as well. That is your own doctor's decision, and it works alongside the same habits.

## When to see a doctor

Tests to ask your own doctor about:

- HbA1c and fasting glucose, your average and fasting sugar
- fasting insulin, which with fasting glucose gives an insulin resistance score called HOMA-IR
- a lipid profile, because high triglycerides with low HDL often go with insulin resistance
- liver tests (ALT)

See a doctor soon if you have strong thirst, pass a lot of urine, lose weight without trying, or have blurred vision. These can be signs of high blood sugar. If you already take medicine for sugar, keep your doctor involved before you change how you eat.

## How I help

I read your history and reports, measure your waist, and look at your daily routine. We build a food plan on roti, chawal, daal, salan and chai, with portions and swaps, and add strength training and walking after meals. You log your days in the ARK OS app, and I review your progress at regular check-ins and adjust the plan. When you repeat your tests, I explain what changed.

I do not diagnose or prescribe. Your own doctor looks after your medical care.

## Sources

- Knowler WC and others. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med, 2002. [doi:10.1056/NEJMoa012512](https://doi.org/10.1056/NEJMoa012512)
- WHO Expert Consultation. Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies. Lancet, 2004. [doi:10.1016/S0140-6736(03)15268-3](https://doi.org/10.1016/S0140-6736(03)15268-3)
$md$),
('who-i-help/prediabetes-type-2', 'Prediabetes and type 2 diabetes', 'What prediabetes and type 2 diabetes mean, how lifestyle change lowers the risk, and how coaching works alongside your own doctor.', 'topic', 'pending', $md$
## What it is

Prediabetes means your blood sugar is higher than normal, but not high enough to be called diabetes. Type 2 diabetes means it has stayed high. This usually happens because of insulin resistance, and because the body can no longer make enough extra insulin to keep up.

Doctors tell them apart with your HbA1c, which shows your average sugar over the past few months, and your fasting sugar. Your own doctor confirms any diagnosis.

## Why it matters

Prediabetes is a warning, and the best time to act. Without change, many people with prediabetes go on to develop type 2 diabetes.

Over years, high sugar can harm the eyes, kidneys, nerves, heart and feet. It often causes no symptoms until it has been high for a long time, which is why regular tests matter.

## What affects it

- belly fat and insulin resistance
- low activity and low muscle
- sugary drinks, mithai and large portions at most meals
- short sleep and stress
- family history and age
- illness and some medicines, such as steroid tablets

## What lifestyle change can and cannot do

In the Diabetes Prevention Program, people with raised blood sugar who changed how they ate and moved had 58% fewer new cases of type 2 diabetes over about three years, compared with 31% fewer for metformin. That is why lifestyle comes first.

If you already have type 2 diabetes, changes to food, activity and weight can bring your sugar down, and your medicines may then need adjusting. That decision is your own doctor's, never mine.

Lifestyle change cannot promise that you will come off medicine. Some people need it for the long term, and that is not a failure. Medicine and healthy habits work together.

## When to see a doctor

- If you have strong thirst, pass a lot of urine, lose weight you cannot explain, have blurred vision, or get infections that keep coming back.
- If you take insulin or tablets such as gliclazide or glimepiride, watch for low sugar (shaking, sweating, confusion) when you eat less or move more, and tell your doctor.
- If you have diabetes, keep up regular checks of your eyes, feet and kidneys with your doctor.
- Get urgent care if your sugar readings are very high and you feel very unwell, or you are vomiting and cannot keep fluids down.

## How I help

I start with your history, your reports and your medicines, so the plan fits around your doctor's care. Food is built on the meals you usually eat, with portions and swaps for roti, chawal and chai. You get strength training and more walking, especially after meals.

You log your days in the ARK OS app, and I review your progress at regular check-ins and adjust the plan. When you repeat your HbA1c, I explain the result in plain words and tell you what to discuss with your doctor.

I do not prescribe, and I never change your diabetes medicines. Your own doctor does that.

## Sources

- Knowler WC and others. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med, 2002. [doi:10.1056/NEJMoa012512](https://doi.org/10.1056/NEJMoa012512)
$md$),
('who-i-help/pcos', 'PCOS', 'How PCOS links to insulin resistance, why lifestyle sits at the centre of the 2023 international guideline, and how coaching fits around your own doctor.', 'topic', 'pending', $md$
## What it is

PCOS (polycystic ovary syndrome) is a common hormone condition in women. Common signs are:

- irregular or missed periods
- extra hair on the face or body, or acne
- weight gain around the belly that is hard to shift
- dark, velvety skin on the neck or in the armpits

Many women with PCOS also have insulin resistance, including some who are not overweight. Diagnosis is made by your own doctor or gynaecologist.

## Why it matters

PCOS affects more than periods. It raises the risk of type 2 diabetes, and it can affect fertility, mood and how you feel about yourself.

The 2023 international PCOS guideline keeps a healthy lifestyle at the centre of care, alongside emotional wellbeing and quality of life. It also asks health workers to be aware of weight stigma. Many women with PCOS have been told to "just lose weight" with no help, sometimes unkindly.

## What affects it

- insulin resistance and belly fat
- how active you are, and whether you do strength training
- what and how much you eat
- sleep and stress
- family history

Insulin resistance is part of why losing weight can feel harder with PCOS, and why food, training and sleep matter so much.

## What lifestyle change can and cannot do

Even modest weight loss can help your cycles and your metabolic health. Regular activity and strength training help how your body handles sugar, often before the scale moves.

Lifestyle change does not make PCOS go away. It does not replace fertility care, or medicines your doctor may suggest for periods, skin or hair. It is the base those treatments work on.

## When to see a doctor

See your own doctor or gynaecologist if:

- your periods stop for several months, or bleeding is very heavy
- you are trying to get pregnant
- hair growth or acne gets worse quickly, or your voice deepens, because these can have other causes
- you feel low or anxious most days
- you have not had your blood sugar checked recently

## How I help

The conversation is private and practical: what you eat, how you train and what gets in the way. We build a food plan on your family's food, add strength training at home or in a gym, and work on sleep and stress. Your cycle, symptoms and energy are part of the plan.

You log your days in the ARK OS app. I review your progress at regular check-ins and adjust the plan. Fertility treatment and medicines stay with your gynaecologist or your own doctor.

## Sources

- Teede HJ and others. Recommendations from the 2023 International Evidence-based Guideline for the Assessment and Management of Polycystic Ovary Syndrome. J Clin Endocrinol Metab, 2023. [doi:10.1210/clinem/dgad463](https://doi.org/10.1210/clinem/dgad463)
$md$),
('who-i-help/fatty-liver', 'Fatty liver', 'What fatty liver (MASLD) is, why it is linked to insulin resistance, and why lifestyle change and weight loss are the core of care.', 'topic', 'pending', $md$
## What it is

Fatty liver means extra fat has built up in your liver. The newer name is MASLD, metabolic dysfunction-associated steatotic liver disease.

It is often found by chance on an ultrasound or in a liver blood test. It usually causes no symptoms at first, so many people feel completely well when they are told.

## Why it matters

Fatty liver is closely linked to insulin resistance, belly fat, type 2 diabetes and high triglycerides. In some people the extra fat slowly damages the liver and leads to scarring over years. People with fatty liver also have a higher risk of heart disease. Finding it early gives you more time to act.

## What affects it

- belly fat and insulin resistance
- type 2 diabetes
- sugary drinks and large portions
- sitting for most of the day
- alcohol, which makes it worse

## What lifestyle change can and cannot do

Liver specialists' guidance (AASLD, 2023) puts lifestyle change and weight loss at the core of care. That means eating a little less than your body uses, being more active and avoiding alcohol.

Lifestyle change cannot tell you how your liver is doing. You cannot feel it, so your own doctor follows your liver tests and scans. There is no special liver detox food, drink or supplement. If the liver already has a lot of scarring, you need a liver specialist as well as lifestyle change.

## When to see a doctor

Ask your own doctor how often to repeat your liver tests or scan, and whether you need a check for scarring.

Get urgent medical care for any of these:

- yellow eyes or skin
- dark urine
- swelling of the belly or legs
- vomiting blood, or black stools
- confusion or unusual sleepiness

## How I help

We build a food plan on your usual meals, with fewer sugary drinks and sensible portions of roti and chawal. You get strength training and daily steps, and help with sleep. You log your days in the ARK OS app, and I review your progress at regular check-ins and adjust the plan.

When you repeat your liver tests, I explain them in plain words. Diagnosis, scans and any medicine stay with your own doctor.

## Sources

- Rinella ME and others. AASLD Practice Guidance on the clinical assessment and management of nonalcoholic fatty liver disease. Hepatology, 2023. [doi:10.1097/HEP.0000000000000323](https://doi.org/10.1097/HEP.0000000000000323)
$md$),
-- EXTRA MEDICAL REVIEW: prescription medicines. Dr. ARK checks every line before publishing.
('who-i-help/glp-1', 'On GLP-1 medicines', 'Lifestyle support for people on GLP-1 medicines such as Mounjaro or Ozempic, which their own doctor prescribes and manages.', 'topic', 'pending', $md$
## What it is

GLP-1 medicines include semaglutide (Ozempic, Wegovy) and tirzepatide (Mounjaro), which also acts on a second hormone called GIP. Most are injections. They copy gut hormones that tell your brain you are full, and they slow how fast your stomach empties. Doctors prescribe them for type 2 diabetes and, in some cases, for weight.

Your own doctor decides whether one suits you, prescribes it, sets the dose and follows you up. I do not prescribe, supply, start, stop or change these medicines. My work is the food, training and habits around them.

## Why it matters

These medicines help many people lose weight. Two problems are common.

First, when you eat much less, your body can lose muscle along with fat, unless you eat enough protein and use your muscles. You end up lighter but weaker, and with less muscle your body uses less energy every day.

Second, appetite usually comes back when the medicine stops. If your eating habits did not change while you were on it, there is little holding the result in place.

## What affects it

- protein: on a small appetite, it is easy to eat too little
- strength training, which tells your body to keep its muscle
- side effects such as nausea, early fullness and constipation, which change what you can eat
- fluids, because a small appetite often means drinking less too
- food choices, because each smaller meal has to count
- sleep and stress

## What lifestyle change can and cannot do

Good food and training can help you keep muscle, eat well on a smaller appetite, and build habits that are still there if the medicine stops. In strength training studies, extra protein helped muscle gains up to about 1.6 g of protein per kg of body weight a day, and gains levelled off after that. If you have kidney disease, check your protein target with your own doctor.

Lifestyle change cannot replace the medicine, set the dose, or deal with side effects medically. It cannot promise that the weight stays off after you stop, but it makes that more likely.

## When to see a doctor

Side effects go to your own doctor, the one who prescribed the medicine. Contact them promptly if:

- vomiting or diarrhoea will not settle, or you cannot keep fluids down
- you have severe belly pain, especially if it goes through to your back
- you have pain in the upper right side of your belly, or yellow eyes or skin
- you also take insulin or tablets such as gliclazide or glimepiride and get signs of low sugar (shaking, sweating, confusion)
- you are pregnant or planning a pregnancy
- you want to stop the medicine or change the dose

Do not buy these medicines without a prescription, and never use someone else's pen. For severe pain or feeling very unwell, go to a hospital.

## How I help

- A protein target you can actually reach on a small appetite, using food you already have: eggs, daal, chana, dahi, chicken and fish.
- Strength training from the start, at home or in a gym, because muscle is kept by being used.
- Meals planned around your side effects, which your doctor knows about.
- Progress measured by your waist, your strength and how you feel, as well as the scale.
- Planning for the day the medicine stops. If you and your own doctor decide to stop or lower it, the habits are already in place before your appetite returns.

You log your days in the ARK OS app, and I review your progress at regular check-ins and adjust the plan.

## Sources

- Morton RW and others. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med, 2018. [doi:10.1136/bjsports-2017-097608](https://doi.org/10.1136/bjsports-2017-097608)
$md$),
('work-with-dr-ark', 'Work with Dr. ARK', 'What one-to-one coaching with Dr. ARK involves, who it may suit, its limits, and how to start with a WhatsApp message.', 'page', 'pending', $md$
Coaching with me is one-to-one and online, for South Asians in Pakistan and abroad. It is a paid service.

## What coaching involves

Every client goes through the same five steps. What happens inside each step depends on you.

1. **Assess.** I look at your goals, health history, medicines, reports, daily routine, food, sleep and stress.
2. **Plan.** We agree a goal and build a food and training plan around your life and your family's food.
3. **Implement.** You follow the plan and log food, training, sleep and steps in the ARK OS app. You can ask me questions on WhatsApp.
4. **Review.** I look at your progress at regular check-ins.
5. **Adjust.** I change the plan when progress stalls or your life changes.

## Who it may suit

- Your sugar, HbA1c, liver tests or blood fats are drifting the wrong way.
- You have insulin resistance, prediabetes, type 2 diabetes, PCOS or fatty liver, and your own doctor looks after the medical side.
- You have belly fat that has not moved in years.
- Diabetes or heart disease runs in your family.
- You are on a GLP-1 medicine from your own doctor and want to keep your muscle.

You do not need to be ill to start. You need to be ready to take it seriously.

## Who it is not for

- You want to lose ten kilos before a wedding next month.
- You are not willing to do any training.
- You will not log your day in the app.
- You want someone else to do it for you.
- You need a diagnosis, a prescription or urgent medical care.

## What coaching does not do

Coaching works alongside your own doctor. I do not diagnose, prescribe, change your medicines or give emergency care. If something needs medical attention, I will tell you to see your doctor. In an emergency, go to the nearest hospital.

## How to start

1. Message me on WhatsApp. Tell me your goal, your main health concerns and where you live.
2. We have a first conversation about your health, your routine and what you want to change.
3. I suggest the option that fits you, or tell you honestly if coaching is not right for you now.
4. Every coaching option comes with its details and terms in writing before you pay.

Coaching is paid. The cost depends on the support you need, and you see it in writing before you decide anything.
$md$),
('contact', 'Contact Dr. ARK', 'How to reach Dr. ARK: WhatsApp is the quickest way, and Instagram also works.', 'page', 'pending', $md$
WhatsApp is the quickest way to reach me.

To help me reply properly, tell me in your first message:

- your main goal
- your main health concerns, and any medicines you take
- where you live, city and country

You do not need to send reports yet. If they would help, I will ask for them.

Instagram also works. Send me a direct message there.

WhatsApp and Instagram are not for emergencies. If you feel very unwell, contact your own doctor or go to the nearest hospital.
$md$),
('about', 'About Dr. ARK', 'Dr. Abdur Rehman Khan (Dr. ARK): a doctor who trained separately as a personal trainer and a nutrition coach, to help people long before they need medicine.', 'page', 'pending', $md$
I am Dr. Abdur Rehman Khan, Dr. ARK for short. I am a doctor, and I coach people online, from Peshawar, on fat loss and metabolic health. Most of the people I work with are South Asians in Pakistan and abroad.

## Why I do this work

I got tired of meeting people too late.

In medicine you see the same story again and again: a man in his forties just told he is diabetic, a fatty liver found by accident on a scan, a first heart attack at the same age his father had one. The fifteen years before were there to see. The waist grew slowly, the sugar crept up in tests nobody followed, and the advice came once, in a hurry, with nobody to help.

## My training

- MBBS, registered with the PMDC (829867-03-M)
- NASM Certified Personal Trainer
- Precision Nutrition Level 1 nutrition coach

A medical degree taught me about disease: how to find it, test for it and manage it. It taught me much less about helping someone change how they eat and move, week after week. So I trained separately as a personal trainer with NASM and as a nutrition coach with Precision Nutrition. I wanted to help people long before they need medicine.

## How I work

Coaching is one-to-one. I learn about your health, your food, your routine and what has not worked before. Then we build a plan around your life, with the roti, chawal, daal and chai your family already eats, and training you can do at home or in a gym. You log your days in the ARK OS app, I review your progress regularly, and the plan changes when it needs to. Questions come to me on WhatsApp.

I keep my client list small so I can read everything myself.

## What I do not do

I do not diagnose, prescribe or change medicines for the people I coach, and I do not give emergency care. Your own doctor stays in charge of your medical care, and I work alongside them. I do not use crash diets or supplement plans.
$md$),
('method', 'How I work', 'The five steps Dr. ARK uses in coaching: assess, plan, implement, review and adjust, built around your health, your food and your life.', 'page', 'pending', $md$
Coaching with me follows five steps. The steps are simple. The work is in fitting them to your goals, your health, your food, your routine, what you can and cannot change, and how your body responds over time.

### Assess

I learn about you first: your goals, health history, medicines, recent reports, waist, sleep, stress, work hours, family meals, and what has and has not worked before. If a doctor is looking after a condition, I plan around their care.

### Plan

We agree a clear goal together and build a plan around it. Food is built on what your family already cooks, such as roti, chawal, daal, salan and chai, with portions and swaps. Training includes strength work at home or in a gym, plus daily walking. The plan also covers sleep, and the hard weeks: dawats, shaadis, travel, Ramadan and Eid.

### Implement

You follow the plan in your real life and log your food, training, sleep and steps in the ARK OS app. It takes a few minutes a day. Questions come to me on WhatsApp.

### Review

At regular check-ins I look at your logs, your measurements and how you feel. When you repeat blood tests, I explain the numbers in plain words.

### Adjust

When progress stalls or life changes, the plan changes. A new job, a new baby, an injury or a bad month is part of the process, and we plan around it.

## Why lifestyle comes first

Medical guidelines put food, activity, sleep and habit change first for insulin resistance, prediabetes, PCOS and fatty liver. In the Diabetes Prevention Program, lifestyle change lowered new cases of type 2 diabetes by 58%, compared with 31% for metformin. Medicine still matters, and your own doctor keeps your prescriptions. Lifestyle is the base it works on.

## How this differs from a diet chart

A diet chart is one sheet of paper, given once, often with no roti on it. Nobody checks whether it fits your life, and nobody changes it when it stops working.

My coaching starts from your life and keeps changing with it. One person looks at your health, your food and your training together, so the pieces do not pull against each other. There are no crash diets and no supplement plans, and I do not prescribe or change medicines for the people I coach.

## Sources

- Knowler WC and others. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med, 2002. [doi:10.1056/NEJMoa012512](https://doi.org/10.1056/NEJMoa012512)
$md$)
on conflict (slug) do update set title = excluded.title, description = excluded.description, body_md = excluded.body_md, kind = excluded.kind, status = 'pending' where public.content.status <> 'archived';

-- The old questions (several described the old offer) leave the admin's question list,
-- so none can be published again by mistake. Nothing is deleted; a question kept word for word stays as it is.
update public.faqs set site_version = 1
 where site_version = 2 and question not in (
  'Who is Dr. ARK?',
  'What are your qualifications?',
  'How does coaching work?',
  'How much does coaching cost?',
  'How much time does it take each day?',
  'Which app do you use?',
  'I tried a coach before and it did not work. Why would this be different?',
  'What happens when coaching ends?',
  'Can I still eat roti and rice?',
  'Will I have to cook separately from my family?',
  'What about dawats, shaadis and Ramadan?',
  'Do I need to join a gym?',
  'Can I lose fat and build muscle at the same time?',
  'Will you change my medicines?',
  'Do I need to get blood tests done?',
  'Does coaching replace my doctor?',
  'I have PCOS. Can you help?',
  'I am on Mounjaro or Ozempic. Can you help?',
  'I live outside Pakistan. Can I work with you?'
);

insert into public.faqs (question, answer, group_name, show_on_home, site_version, published, sort_order)
select * from (values
  ('Who is Dr. ARK?', 'I am Dr. Abdur Rehman Khan, a doctor (MBBS) who also trained as a personal trainer and a nutrition coach. I coach people online on fat loss and metabolic health, mostly South Asians in Pakistan and abroad.', 'About Dr. ARK', true, 2::smallint, false, 1),
  ('What are your qualifications?', 'MBBS, registered with the PMDC (829867-03-M). I am also a NASM Certified Personal Trainer and a Precision Nutrition Level 1 nutrition coach.', 'About Dr. ARK', false, 2::smallint, false, 2),
  ('How does coaching work?', 'I start by learning about your health, food and routine. We agree a goal and build a food and training plan around your life. You log your days in the ARK OS app, and I review your progress at regular check-ins and change the plan when it stalls.', 'Coaching', true, 2::smallint, false, 3),
  ('How much does coaching cost?', 'It depends on the support you need. After a first conversation on WhatsApp, I suggest the option that fits you and send its details and price in writing. You see everything before you pay.', 'Coaching', true, 2::smallint, false, 4),
  ('How much time does it take each day?', 'A few minutes to log your day in the app, plus your training sessions. How many sessions you do each week depends on your plan and your routine.', 'Coaching', false, 2::smallint, false, 5),
  ('Which app do you use?', 'ARK OS, our own app. Your plan, workouts, daily logs and progress sit in one place.', 'Coaching', false, 2::smallint, false, 6),
  ('I tried a coach before and it did not work. Why would this be different?', 'A lot of coaching is one plan, sent once, with nobody checking what else is getting in the way. I review your progress regularly, look at your sleep, stress and health as well as your food, and change the plan when it stops working.', 'Coaching', false, 2::smallint, false, 7),
  ('What happens when coaching ends?', 'You leave with a plan for keeping your results and running it yourself. If you want lighter support after that, we can talk about it.', 'Coaching', false, 2::smallint, false, 8),
  ('Can I still eat roti and rice?', 'Yes. Roti and rice did not make you gain weight. Eating more than your body uses did. We work out how much you can have and when to have it.', 'Food', true, 2::smallint, false, 9),
  ('Will I have to cook separately from my family?', 'Usually not. Your plan is built on the food your family already cooks, with changes to your own portions.', 'Food', false, 2::smallint, false, 10),
  ('What about dawats, shaadis and Ramadan?', 'They are part of real life, so your plan includes them from the start. We plan how to eat at functions, during Ramadan and at Eid, so one heavy dinner does not undo your week.', 'Food', false, 2::smallint, false, 11),
  ('Do I need to join a gym?', 'No. Your training can be done at home or in a gym, whichever suits your life.', 'Training', true, 2::smallint, false, 12),
  ('Can I lose fat and build muscle at the same time?', 'Yes, especially if you are new to proper training or coming back after a break. It needs enough protein, real strength training and a sensible amount of food.', 'Training', false, 2::smallint, false, 13),
  ('Will you change my medicines?', 'No. Your own doctor keeps your prescriptions. Your plan is built around them, and I tell you what to discuss with your doctor as your numbers change.', 'Medical', true, 2::smallint, false, 14),
  ('Do I need to get blood tests done?', 'If you have recent reports, send them. If not, I tell you which tests are worth doing, and you can get them at any lab near you, in Pakistan or abroad.', 'Medical', true, 2::smallint, false, 15),
  ('Does coaching replace my doctor?', 'No. This is lifestyle coaching from a doctor. Your own doctor stays in charge of your diagnosis, your medicines and any emergency care.', 'Medical', false, 2::smallint, false, 16),
  ('I have PCOS. Can you help?', 'Yes. PCOS is one of the problems I help people work on. We work on food, training, sleep and habits, and your cycle and symptoms are part of the plan. Fertility care and medicines stay with your own doctor or gynaecologist.', 'Medical', false, 2::smallint, false, 17),
  ('I am on Mounjaro or Ozempic. Can you help?', 'Yes, alongside the doctor who prescribed it. Your doctor handles the medicine, the dose and any side effects. I help you eat enough protein, keep your muscle with strength training, and plan for the day you stop.', 'Medical', false, 2::smallint, false, 18),
  ('I live outside Pakistan. Can I work with you?', 'Yes. Coaching is online, on the ARK OS app and WhatsApp. Your food plan is built on desi food wherever you buy it, blood tests can be done at a local lab, and calls fit your time zone.', 'Living abroad', true, 2::smallint, false, 19)
) as v(question, answer, group_name, show_on_home, site_version, published, sort_order)
where not exists (select 1 from public.faqs f where f.question = v.question);
