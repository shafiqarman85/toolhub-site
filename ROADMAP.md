# KitPearl 30-day roadmap

Each daily run takes the next unchecked items (about 6 per day, mixed sections), builds them,
tests them, releases them, and ticks them here as `[x]` with the date.

## Day 1 (done 2026-12-16)
- [x] 20 tools: word-counter, case-converter, remove-duplicate-lines, lorem-ipsum-generator, age-calculator, bmi-calculator, percentage-calculator, loan-emi-calculator, gpa-calculator, zakat-calculator, date-difference-calculator, land-measurement-converter, number-to-words, image-compressor, image-resizer, image-converter, json-formatter, base64-encoder-decoder, password-generator, qr-code-generator
- [x] 5 games: 2048-game, snake, tic-tac-toe, memory-match, minesweeper

## Day 1b (done 2026-12-16, live session)
- [x] 66 more items: 12 unit converters + 12 pair pages (kg-to-lbs etc., build/items_conv.py), 7 PDF tools, 7 text tools, 4 dev tools,
  7 calculators, roman/colour/base/csv/time-zone converters, 7 daily tools, sudoku, four-in-a-row (connect-four), sliding-puzzle, hangman,
  free-software-downloads directory (build/software.py). Animated 3D icons, OG image, plugin 1.2 (breadcrumbs, ItemList, llms.txt, IndexNow).
- Notes: unit-converter was done as separate pages; connect-four is called "Four in a Row" (Connect Four is a trademark).
- [x] color-picker-from-image (still open) (done 2026-12-17)

## Day 1c (done 2026-12-16, live session)
- [x] 11 templates (assets/kp-tpl.js engine; build/items_b3.py), 10 games (brick-breaker, paddle-ball, whack-a-mole, word-search, color-memory, dots-and-boxes, math-quiz, capital-city-quiz, block-drop, pearl-bird), Windows 11 official guide, 28 more software links (80 total).

## Day 2 (done 2026-12-17, scheduled run)
- [x] 15 items: crop-image, meme-generator, favicon-generator, markdown-to-html, meta-tag-generator, voice-recorder, calorie-calculator,
  pregnancy-due-date-calculator, hijri-date-converter, word-guess, checkers, solitaire, meeting-minutes-template, quotation-template, countries-of-the-world (data).

## Day 3 (done 2026-12-17, scheduled run)
- [x] 15 items: color-picker-from-image, svg-to-png, shoe-size-converter, robots-txt-generator, html-css-js-minifier, what-is-my-screen-resolution,
  grade-percentage-to-cgpa, typing-game (Word Rain), chess (own engine, 4 levels), travel-itinerary-template, business-plan-outline,
  sponsorship-letter-for-visa, periodic-table, country-calling-codes, world-currencies (data). build/items_b5.py.

## Day 4 (done 2026-12-18, scheduled run)
- [x] 15 items: pdf-to-images (pdf.js 3.11.174 legacy build), sign-pdf, screen-recorder, audio-cutter-ringtone-maker, photo-frame-maker,
  bangla-calendar-converter, qibla-direction, prayer-times (adhan 4.4.3), sample-files-for-testing, ludo, house-rent-agreement-bangladesh,
  world-time-zones, emoji-list, airports-of-the-world (OurAirports), baby-names-with-meanings (data). build/items_b6.py.

## More ideas (added 2026-12-18)
- [ ] pdf-to-text (pdf.js text extraction, copy or .txt)
- [ ] reorder-pdf-pages (drag page thumbnails, pdf-lib)
- [ ] vat-calculator-bangladesh (add/remove VAT; rates with source and date; estimate note)
- [ ] mortgage-calculator (amortisation table, US/UK wording)
- [ ] image-to-base64 (data URI, CSS background snippet)
- [ ] snakes-and-ladders (traditional game, original art, vs computer)
- [ ] sea-battle (original naval guessing game vs computer)
- [ ] tile-match (original mahjong-style matching puzzle; own tile art)
- [ ] salary-certificate-template
- [ ] house-rent-receipt-template
- [ ] us-states-and-capitals (public-domain facts; name source)
- [ ] bangladesh-national-days (dates from official government sources; cite them)

## Free software directory (tools/free-software-downloads, data in build/software.py)
- [ ] Add 10 more programs per run when nothing else is left: official site links only, no torrent clients, VPNs, cracks or repacks.

## Tools – PDF (use pdf-lib from jsDelivr: https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js)
- [x] merge-pdf
- [x] split-pdf (extract pages / split every N pages)
- [x] images-to-pdf (JPG/PNG to one PDF)
- [x] rotate-pdf
- [x] add-page-numbers-to-pdf
- [x] watermark-pdf
- [x] remove-pdf-pages
- [x] pdf-to-images (pdf.js: https://cdn.jsdelivr.net/npm/pdfjs-dist@4.0.379/build/pdf.min.mjs or legacy build) (done 2026-12-18)
- [x] sign-pdf (draw signature, place on page) (done 2026-12-18)

## Tools – Text & Bangla
- [ ] bijoy-to-unicode-converter (and unicode to bijoy; full SutonnyMJ mapping)
- [ ] bangla-phonetic-typing (Avro-style phonetic in a textarea)
- [x] text-compare (diff two texts)
- [x] find-and-replace-text
- [x] text-to-speech (Web Speech API)
- [ ] speech-to-text (Web Speech API, where supported) – on hold: Chrome sends the audio to Google for recognition, which conflicts with the no-upload rule; build only with on-device recognition and say so on the page
- [x] fancy-text-generator (Unicode styles for Instagram bios)
- [x] slug-generator
- [x] reverse-text / text repeater
- [x] character-counter-for-social (X, Instagram, YouTube, meta description limits)

## Tools – Calculators
- [x] scientific-calculator
- [x] tip-and-bill-splitter
- [x] discount-calculator
- [x] compound-interest-calculator
- [x] savings-goal-calculator
- [ ] fd-dps-calculator (Bangladesh fixed deposit / DPS)
- [ ] income-tax-calculator-bangladesh (state the tax year and source; mark as estimate)
- [x] calorie-calculator (BMR/TDEE, Mifflin-St Jeor; health disclaimer) (done 2026-12-17)
- [x] pregnancy-due-date-calculator (health disclaimer) (done 2026-12-17)
- [x] sleep-calculator
- [ ] electricity-bill-calculator-bangladesh (slab rates with source and date)
- [x] fuel-cost-calculator
- [x] grade-percentage-to-cgpa (done 2026-12-17)

## Tools – Converters
- [x] unit-converter (length, weight, temperature, area, volume, speed, time, data)
- [x] time-zone-converter (Intl API)
- [x] bangla-calendar-converter (Bangabda; Revised Bangla calendar used in Bangladesh) (done 2026-12-18)
- [x] hijri-date-converter (Intl islamic-umalqura) (done 2026-12-17)
- [x] roman-numeral-converter
- [x] color-converter (HEX, RGB, HSL) and color-picker-from-image (done 2026-12-17)
- [x] binary-hex-decimal-converter
- [x] shoe-size-converter (US/UK/EU) (done 2026-12-17)
- [x] csv-to-json and json-to-csv

## Tools – Image & media
- [ ] background-remover (@imgly/background-removal from jsDelivr, runs in browser)
- [x] crop-image (done 2026-12-17)
- [ ] image-to-text-ocr (tesseract.js, English + Bangla)
- [x] meme-generator (user's own image + text) (done 2026-12-17)
- [x] photo-frame-maker (Eid, birthday, generic frames drawn in canvas) (done 2026-12-18)
- [x] favicon-generator (done 2026-12-17)
- [x] image-to-base64 (covered) / svg-to-png (done 2026-12-17)
- [x] screen-recorder (MediaRecorder) (done 2026-12-18)
- [x] voice-recorder (done 2026-12-17)
- [x] audio-cutter-ringtone-maker (Web Audio) (done 2026-12-18)
- [ ] video-to-gif or video-to-mp3 (ffmpeg.wasm only if it loads from jsDelivr)

## Tools – Developer, web, security
- [x] url-encoder-decoder
- [x] uuid-generator
- [x] hash-generator (SHA-1/256/512 via SubtleCrypto)
- [x] regex-tester
- [x] html-css-js-minifier (simple) (done 2026-12-17)
- [x] meta-tag-generator (done 2026-12-17)
- [x] robots-txt-generator (done 2026-12-17)
- [x] what-is-my-screen-resolution / browser info (done 2026-12-17)
- [x] markdown-to-html (done 2026-12-17)

## Tools – Islamic & daily life
- [x] prayer-times (adhan.js from jsDelivr; user location or city; method selection) (done 2026-12-18)
- [x] qibla-direction (calculation from coordinates; compass where supported) (done 2026-12-18)
- [x] tasbih-counter
- [ ] faraid-inheritance-calculator (clear disclaimer; consult a scholar)
- [x] random-name-picker / spin-the-wheel
- [x] countdown-timer and stopwatch
- [x] pomodoro-timer
- [x] typing-speed-test
- [x] to-do-list (saved in browser)
- [x] online-notepad (saved in browser)

## Games (all original code; no copyrighted characters, names or art)
- [x] ludo (4 players, local + vs computer) (done 2026-12-18)
- [x] chess (vs computer: write a small engine or use chess.js + simple minimax; no Stockfish files unless loaded from jsDelivr with its GPL licence noted) (done 2026-12-17)
- [x] sudoku (generator + 3 levels)
- [x] solitaire (Klondike) (done 2026-12-17)
- [x] connect-four
- [x] checkers (done 2026-12-17)
- [x] word-search
- [x] word-guess (5-letter, own word list; do not copy the Wordle name or design) (done 2026-12-17)
- [x] hangman
- [x] breakout (bricks)
- [x] flappy-style game (original name and art, e.g. "Pearl Bird")
- [x] pong
- [x] tetris-style block game (original name, e.g. "Block Drop"; Tetris is a trademark)
- [ ] carrom
- [x] dots-and-boxes
- [x] sliding-puzzle (15 puzzle)
- [x] flag-quiz and capital-city-quiz
- [x] math-quiz for kids
- [x] typing-game (done 2026-12-17)
- [x] simon-says memory
- [ ] 2048 variants (3x3, 5x5) as options inside 2048-game

## Templates (type "template": render a live preview + edit fields + Download as Word (.doc via HTML blob) + Print / Save as PDF)
- [x] cv-resume-template-fresher
- [x] cv-resume-template-experienced
- [x] cover-letter-template
- [x] job-application-letter-bangla (চাকরির আবেদনপত্র)
- [x] leave-application (ছুটির দরখাস্ত, school and office; Bangla + English)
- [x] resignation-letter
- [x] experience-certificate
- [x] visa-cover-letter (tourist)
- [x] no-objection-certificate-noc (employer, for visa)
- [x] sponsorship-letter-for-visa (done 2026-12-17)
- [x] invitation-letter-for-visa
- [x] travel-itinerary-template (done 2026-12-17)
- [x] invoice-template (with live totals)
- [x] quotation-template (done 2026-12-17)
- [x] money-receipt-template (Bangla + English)
- [x] house-rent-agreement-bangladesh (sample only; "not legal advice; consult a lawyer") (done 2026-12-18)
- [x] meeting-minutes-template (done 2026-12-17)
- [x] business-plan-outline (done 2026-12-17)
- [x] sample-files-for-testing (links/generators: sample PDF, sample CSV, sample JSON, sample JPG/PNG generated in browser, sample MP3 tone via Web Audio) (done 2026-12-18)

## Data (type "data": searchable sortable table + Download CSV + Download JSON; cite the source and licence on the page)
- [x] countries-of-the-world (name, ISO codes, capital, currency, calling code, region; from a public-domain/CC0 dataset such as mledoze/countries (ODbL – credit it) or Unicode CLDR) (done 2026-12-17)
- [x] world-currencies (ISO 4217) (done 2026-12-17)
- [x] country-calling-codes (done 2026-12-17)
- [x] world-time-zones (IANA) (done 2026-12-18)
- [ ] bangladesh-divisions-districts-upazilas (open data, e.g. nuhil/bangladesh-geocode, credit licence)
- [ ] bangladesh-public-holidays-2027 (from the official government gazette; cite it)
- [x] airports-of-the-world (OurAirports, public domain) (done 2026-12-18)
- [ ] world-universities (Hipo university-domains-list) – on hold: the repository shows no licence file (checked 2026-12-18); use only once a licence is confirmed
- [x] periodic-table (public data) (done 2026-12-17)
- [x] emoji-list (Unicode) (done 2026-12-18)
- [x] baby-names-with-meanings (Bangla and Arabic; write your own entries) (done 2026-12-18)
- [ ] driving-side-and-plug-types-by-country
- [ ] embassies-in-dhaka (official public contact pages only; cite each source; no private people)
- [ ] food-nutrition-facts (USDA FoodData Central, public domain; a small common-foods subset)

## Site pages (once)
- [ ] /about/, /privacy-policy/, /contact/ pages (needed for AdSense) – create via WordPress admin only if the user asks; otherwise skip
