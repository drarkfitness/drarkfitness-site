# Website database (Supabase project `sexvpekhjeweykcibhmr`)

Snapshot taken 2026-12-01 with the public (anon) key, after the project was restored from a pause.
Column types and RLS policies are not visible with the anon key; columns below are what the REST API returns.

## Tables visible to the public key

| Table | Rows visible | Columns |
| --- | --- | --- |
| `site_content` | 21 | `key, value (text), updated_at` |
| `client_results` | 2 (both published, consent given) | `id, created_at, sort_order, published, name, age, duration, category, quote, before_text, changed_text, result_text, photo_before, photo_after, weight_start, weight_end, waist_start, waist_end, hba1c_start, hba1c_end, consent_given, consent_note, focal_before, focal_after, occupation, full_story, before_zoom, before_x, before_y, after_zoom, after_x, after_y, weight_unit, waist_unit, headline, video_url, video_zoom, video_x, video_y` |
| `faqs` | 14 | `id, sort_order, published, question, answer` |
| `leads` | 0 visible (insert-only for the public) | `name, whatsapp, city, goal, tried, start_when, status` (from the old site's insert) |
| `page_views` | 0 visible (insert-only) | `path, referrer, device, event` (from the old site's insert) |
| `content`, `programs`, `subscribers`, `automation_log` | exist, 0 visible | unknown (empty or hidden by RLS) |
| `images`, `resources` | do not exist | |

Storage bucket: `images` (public URLs under `/storage/v1/object/public/images/`).

## `site_content` keys in use

`program_name, photo_hero, photo_hero_zoom, photo_hero_x, photo_hero_y, photo_about, photo_about_zoom, photo_about_x, photo_about_y, price ("PKR 80,000"), price_pkr ("PKR 80,000"), price_usd ("USD 300"), price_note, places_left ("8"), whatsapp_number ("923329999875"), whatsapp_display, email, instagram ("dr.arkfitness"), tiktok ("drarkfitness"), city, video_url`

Prices are stored as display strings, contact links as handles.

## Client results `category` values seen

`fat_loss`, `muscle`
