# KitPearl 30-day roadmap

Each daily run takes the next unchecked items (about 6 per day, mixed sections), builds them,
tests them, releases them, and ticks them here as `[x]` with the date.

## Day 1 (done 2026-12-16)
- [x] 20 tools: word-counter, case-converter, remove-duplicate-lines, lorem-ipsum-generator, age-calculator, bmi-calculator, percentage-calculator, loan-emi-calculator, gpa-calculator, zakat-calculator, date-difference-calculator, land-measurement-converter, number-to-words, image-compressor, image-resizer, image-converter, json-formatter, base64-encoder-decoder, password-generator, qr-code-generator
- [x] 5 games: 2048-game, snake, tic-tac-toe, memory-match, minesweeper

## Tools – PDF (use pdf-lib from jsDelivr: https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js)
- [ ] merge-pdf
- [ ] split-pdf (extract pages / split every N pages)
- [ ] images-to-pdf (JPG/PNG to one PDF)
- [ ] rotate-pdf
- [ ] add-page-numbers-to-pdf
- [ ] watermark-pdf
- [ ] remove-pdf-pages
- [ ] pdf-to-images (pdf.js: https://cdn.jsdelivr.net/npm/pdfjs-dist@4.0.379/build/pdf.min.mjs or legacy build)
- [ ] sign-pdf (draw signature, place on page)

## Tools – Text & Bangla
- [ ] bijoy-to-unicode-converter (and unicode to bijoy; full SutonnyMJ mapping)
- [ ] bangla-phonetic-typing (Avro-style phonetic in a textarea)
- [ ] text-compare (diff two texts)
- [ ] find-and-replace-text
- [ ] text-to-speech (Web Speech API)
- [ ] speech-to-text (Web Speech API, where supported)
- [ ] fancy-text-generator (Unicode styles for Instagram bios)
- [ ] slug-generator
- [ ] reverse-text / text repeater
- [ ] character-counter-for-social (X, Instagram, YouTube, meta description limits)

## Tools – Calculators
- [ ] scientific-calculator
- [ ] tip-and-bill-splitter
- [ ] discount-calculator
- [ ] compound-interest-calculator
- [ ] savings-goal-calculator
- [ ] fd-dps-calculator (Bangladesh fixed deposit / DPS)
- [ ] income-tax-calculator-bangladesh (state the tax year and source; mark as estimate)
- [ ] calorie-calculator (BMR/TDEE, Mifflin-St Jeor; health disclaimer)
- [ ] pregnancy-due-date-calculator (health disclaimer)
- [ ] sleep-calculator
- [ ] electricity-bill-calculator-bangladesh (slab rates with source and date)
- [ ] fuel-cost-calculator
- [ ] grade-percentage-to-cgpa

## Tools – Converters
- [ ] unit-converter (length, weight, temperature, area, volume, speed, time, data)
- [ ] time-zone-converter (Intl API)
- [ ] bangla-calendar-converter (Bangabda; Revised Bangla calendar used in Bangladesh)
- [ ] hijri-date-converter (Intl islamic-umalqura)
- [ ] roman-numeral-converter
- [ ] color-converter (HEX, RGB, HSL) and color-picker-from-image
- [ ] binary-hex-decimal-converter
- [ ] shoe-size-converter (US/UK/EU)
- [ ] csv-to-json and json-to-csv

## Tools – Image & media
- [ ] background-remover (@imgly/background-removal from jsDelivr, runs in browser)
- [ ] crop-image
- [ ] image-to-text-ocr (tesseract.js, English + Bangla)
- [ ] meme-generator (user's own image + text)
- [ ] photo-frame-maker (Eid, birthday, generic frames drawn in canvas)
- [ ] favicon-generator
- [ ] image-to-base64 (covered) / svg-to-png
- [ ] screen-recorder (MediaRecorder)
- [ ] voice-recorder
- [ ] audio-cutter-ringtone-maker (Web Audio)
- [ ] video-to-gif or video-to-mp3 (ffmpeg.wasm only if it loads from jsDelivr)

## Tools – Developer, web, security
- [ ] url-encoder-decoder
- [ ] uuid-generator
- [ ] hash-generator (SHA-1/256/512 via SubtleCrypto)
- [ ] regex-tester
- [ ] html-css-js-minifier (simple)
- [ ] meta-tag-generator
- [ ] robots-txt-generator
- [ ] what-is-my-screen-resolution / browser info
- [ ] markdown-to-html

## Tools – Islamic & daily life
- [ ] prayer-times (adhan.js from jsDelivr; user location or city; method selection)
- [ ] qibla-direction (calculation from coordinates; compass where supported)
- [ ] tasbih-counter
- [ ] faraid-inheritance-calculator (clear disclaimer; consult a scholar)
- [ ] random-name-picker / spin-the-wheel
- [ ] countdown-timer and stopwatch
- [ ] pomodoro-timer
- [ ] typing-speed-test
- [ ] to-do-list (saved in browser)
- [ ] online-notepad (saved in browser)

## Games (all original code; no copyrighted characters, names or art)
- [ ] ludo (4 players, local + vs computer)
- [ ] chess (vs computer: write a small engine or use chess.js + simple minimax; no Stockfish files unless loaded from jsDelivr with its GPL licence noted)
- [ ] sudoku (generator + 3 levels)
- [ ] solitaire (Klondike)
- [ ] connect-four
- [ ] checkers
- [ ] word-search
- [ ] word-guess (5-letter, own word list; do not copy the Wordle name or design)
- [ ] hangman
- [ ] breakout (bricks)
- [ ] flappy-style game (original name and art, e.g. "Pearl Bird")
- [ ] pong
- [ ] tetris-style block game (original name, e.g. "Block Drop"; Tetris is a trademark)
- [ ] carrom
- [ ] dots-and-boxes
- [ ] sliding-puzzle (15 puzzle)
- [ ] flag-quiz and capital-city-quiz
- [ ] math-quiz for kids
- [ ] typing-game
- [ ] simon-says memory
- [ ] 2048 variants (3x3, 5x5) as options inside 2048-game

## Templates (type "template": render a live preview + edit fields + Download as Word (.doc via HTML blob) + Print / Save as PDF)
- [ ] cv-resume-template-fresher
- [ ] cv-resume-template-experienced
- [ ] cover-letter-template
- [ ] job-application-letter-bangla (চাকরির আবেদনপত্র)
- [ ] leave-application (ছুটির দরখাস্ত, school and office; Bangla + English)
- [ ] resignation-letter
- [ ] experience-certificate
- [ ] visa-cover-letter (tourist)
- [ ] no-objection-certificate-noc (employer, for visa)
- [ ] sponsorship-letter-for-visa
- [ ] invitation-letter-for-visa
- [ ] travel-itinerary-template
- [ ] invoice-template (with live totals)
- [ ] quotation-template
- [ ] money-receipt-template (Bangla + English)
- [ ] house-rent-agreement-bangladesh (sample only; "not legal advice; consult a lawyer")
- [ ] meeting-minutes-template
- [ ] business-plan-outline
- [ ] sample-files-for-testing (links/generators: sample PDF, sample CSV, sample JSON, sample JPG/PNG generated in browser, sample MP3 tone via Web Audio)

## Data (type "data": searchable sortable table + Download CSV + Download JSON; cite the source and licence on the page)
- [ ] countries-of-the-world (name, ISO codes, capital, currency, calling code, region; from a public-domain/CC0 dataset such as mledoze/countries (ODbL – credit it) or Unicode CLDR)
- [ ] world-currencies (ISO 4217)
- [ ] country-calling-codes
- [ ] world-time-zones (IANA)
- [ ] bangladesh-divisions-districts-upazilas (open data, e.g. nuhil/bangladesh-geocode, credit licence)
- [ ] bangladesh-public-holidays-2027 (from the official government gazette; cite it)
- [ ] airports-of-the-world (OurAirports, public domain)
- [ ] world-universities (Hipo university-domains-list, MIT)
- [ ] periodic-table (public data)
- [ ] emoji-list (Unicode)
- [ ] baby-names-with-meanings (Bangla and Arabic; write your own entries)
- [ ] driving-side-and-plug-types-by-country
- [ ] embassies-in-dhaka (official public contact pages only; cite each source; no private people)
- [ ] food-nutrition-facts (USDA FoodData Central, public domain; a small common-foods subset)

## Site pages (once)
- [ ] /about/, /privacy-policy/, /contact/ pages (needed for AdSense) – create via WordPress admin only if the user asks; otherwise skip
