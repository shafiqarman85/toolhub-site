# Unit converter pages (group converters + popular pair pages). Tables are generated from build/units.py.
from units import table, all_units_table, conv, fmt, unit, U
LIBS = ["@self/assets/kp-units.js", "@self/assets/kp-conv.js"]

def app_js(group, a, b, v=1, key=""):
    return f"KP.mount(function (root) {{ KP.conv(root, {{ group: '{group}', from: '{a}', to: '{b}', value: {v}, key: '{key}' }}); }});\n"

G = [
 # slug, group, title, icon, from, to, seo_title, meta, short, keywords, intro, extra sections, faq, values
 ("length-converter", "length", "Length Converter", "📏", "cm", "in",
  "Length Converter – cm, m, km, inch, feet, yard & mile",
  "Convert length between mm, cm, metres, kilometres, inches, feet, yards, miles, nautical miles and haat. Instant results and a full table. Free and private.",
  "Convert mm, cm, m, km, inches, feet, yards and miles.",
  "length converter cm to inches feet to meters km to miles mm inch yard haat",
  "Type a length, pick the units and the answer appears as you type, along with the same length in every other unit.",
  [("Common length conversions", "<ul><li>1 inch = 2.54 cm (exact)</li><li>1 foot = 12 inches = 30.48 cm</li><li>1 metre ≈ 3.2808 feet</li><li>1 mile = 1.609344 km</li><li>1 haat (হাত) is traditionally 18 inches, about 45.7 cm</li></ul>")],
  [("How many cm is 5 feet 6 inches?", "5 feet 6 inches is 66 inches, which is 167.64 cm."), ("Is a metre longer than a yard?", "Yes. A metre is about 1.094 yards, so it is roughly 9 cm longer.")],
  [1, 5, 10, 20, 30, 50, 100]),
 ("weight-converter", "weight", "Weight Converter", "⚖️", "kg", "lb",
  "Weight Converter – kg, g, lb, oz, stone, tola & maund",
  "Convert weight between kilograms, grams, pounds, ounces, stone, tonnes, tola (vori), seer and maund (mon). Instant answer and full table. Free.",
  "Convert kg, g, lb, oz, stone, tola, seer and maund.",
  "weight converter kg to lbs pounds to kg grams ounces stone tola vori maund mon seer",
  "Enter a weight and choose the units. It covers metric and imperial units plus the tola (vori), seer and maund used in Bangladesh, India and Pakistan.",
  [("Traditional South Asian units", "<p>A tola (also called vori or bhori, ভরি) is about 11.664 grams and is still used for gold. A seer (সের) is about 0.933 kg and a maund (মণ) is 40 seer, about 37.32 kg. Local markets can use slightly different values, so check when buying.</p>")],
  [("How many grams is 1 vori of gold?", "1 vori (tola) is about 11.664 grams."), ("How many kg is 1 maund?", "One standard maund is about 37.32 kg.")],
  [1, 2, 5, 10, 25, 50, 100]),
 ("temperature-converter", "temperature", "Temperature Converter", "🌡️", "C", "F",
  "Temperature Converter – Celsius, Fahrenheit & Kelvin",
  "Convert temperatures between Celsius, Fahrenheit and Kelvin instantly. Includes the formulas and a quick chart for weather, cooking and body temperature.",
  "Convert °C, °F and Kelvin with the formulas shown.",
  "temperature converter celsius to fahrenheit fahrenheit to celsius kelvin c to f f to c",
  "Type a temperature and choose the scales. Negative numbers and decimals work too.",
  [("Formulas", "<ul><li>°F = °C × 9/5 + 32</li><li>°C = (°F − 32) × 5/9</li><li>K = °C + 273.15</li></ul><p>Handy points: water freezes at 0 °C (32 °F) and boils at 100 °C (212 °F) at sea level. Normal body temperature is about 37 °C (98.6 °F).</p>")],
  [("At what temperature are Celsius and Fahrenheit the same?", "At −40. −40 °C is exactly −40 °F."), ("Is 38 °C a fever?", "For most people 38 °C (100.4 °F) or higher is considered a fever. Ask a doctor if you are unsure.")],
  [-40, -10, 0, 10, 20, 25, 30, 37, 40, 100]),
 ("area-converter", "area", "Area Converter", "🗺️", "ft2", "m2",
  "Area Converter – sq ft, m², acre, hectare, katha, bigha",
  "Convert area between square feet, square metres, acres, hectares, square miles, decimal (shotangsho), katha and bigha. Free online area converter.",
  "Convert sq ft, m², acres, hectares, decimal, katha and bigha.",
  "area converter square feet to square meter acre hectare decimal katha bigha sq ft",
  "Enter an area and pick the units. It is useful for flats, land, farms and floor plans.",
  [("Land units used in Bangladesh", "<p>This converter uses the common values: 1 katha = 720 sq ft, 1 bigha = 20 katha = 14,400 sq ft, and 1 decimal (শতাংশ) = 1/100 acre = 435.6 sq ft. Some districts use different local values, so check with your local land office. For more Bangladesh land units, use our land measurement converter.</p>")],
  [("How many square feet are in 1 katha?", "720 square feet in the standard Bangladesh measure."), ("How many acres is a hectare?", "One hectare is about 2.471 acres.")],
  [1, 100, 500, 1000, 1200, 1500, 2000]),
 ("volume-converter", "volume", "Volume Converter", "🧪", "l", "gal",
  "Volume Converter – Litres, ml, Gallons, Cups & Fluid Ounces",
  "Convert volume between litres, millilitres, cubic metres, US and UK gallons, cups, pints, quarts, fluid ounces, teaspoons and tablespoons. Free.",
  "Convert litres, ml, gallons, cups, ounces and spoons.",
  "volume converter liters to gallons ml to oz cups to ml tablespoon teaspoon pint quart",
  "Enter a volume and choose the units. US and UK gallons and fluid ounces are listed separately because they are different sizes.",
  [("US vs UK measures", "<p>A US gallon is 3.785 litres, while a UK (imperial) gallon is 4.546 litres. A US cup is about 237 ml; many recipes outside the US use a 250 ml metric cup.</p>")],
  [("How many ml is a tablespoon?", "A US tablespoon is about 14.8 ml; many recipes round it to 15 ml."), ("How many litres are in a gallon?", "3.785 litres in a US gallon and 4.546 litres in a UK gallon.")],
  [0.5, 1, 2, 5, 10, 20]),
 ("speed-converter", "speed", "Speed Converter", "🏎️", "kmh", "mph",
  "Speed Converter – km/h, mph, m/s, knots & ft/s",
  "Convert speed between kilometres per hour, miles per hour, metres per second, knots and feet per second. Instant results with a full table.",
  "Convert km/h, mph, m/s and knots.",
  "speed converter kmh to mph mph to kmh knots m/s",
  "Type a speed and choose the units. Useful for driving abroad, running pace, wind speed and flights.",
  [("Quick facts", "<ul><li>100 km/h ≈ 62.1 mph</li><li>60 mph ≈ 96.6 km/h</li><li>1 knot = 1.852 km/h, used at sea and in aviation</li></ul>")],
  [("Is 120 km/h fast?", "120 km/h is about 74.6 mph, a common motorway speed limit in many countries.")],
  [10, 30, 50, 60, 80, 100, 120]),
 ("time-converter", "time", "Time Unit Converter", "⏳", "h", "min",
  "Time Converter – Seconds, Minutes, Hours, Days, Weeks & Years",
  "Convert time between milliseconds, seconds, minutes, hours, days, weeks, months and years. Instant answers and a table of every unit. Free.",
  "Convert seconds, minutes, hours, days, weeks and years.",
  "time converter hours to minutes seconds to hours days to weeks years to days",
  "Enter an amount of time and choose the units. Months and years use calendar averages.",
  [("How months and years are counted", "<p>A year here is 365.2425 days (the average Gregorian year, including leap years) and a month is one twelfth of that, about 30.44 days.</p>")],
  [("How many seconds are in a day?", "86,400 seconds."), ("How many hours are in a week?", "168 hours.")],
  [1, 2, 6, 12, 24, 48]),
 ("data-storage-converter", "data", "Data Storage Converter", "💾", "GB", "MB",
  "Data Storage Converter – KB, MB, GB, TB, KiB, MiB, GiB",
  "Convert file and storage sizes between bits, bytes, KB, MB, GB, TB and the binary KiB, MiB, GiB, TiB. Learn why a 1 TB drive shows less. Free.",
  "Convert bytes, KB, MB, GB, TB and GiB.",
  "data converter mb to gb gb to mb kb bytes tb gib mib file size",
  "Enter a size and choose the units. Decimal units (KB, MB, GB) use 1,000; binary units (KiB, MiB, GiB) use 1,024.",
  [("Why a 1 TB drive shows about 931 GB", "<p>Drive makers count 1 TB as 1,000,000,000,000 bytes. Windows counts in binary units (1 GiB = 1,073,741,824 bytes) but labels them GB, so the same drive shows about 931 \"GB\".</p>")],
  [("How many MB is 1 GB?", "1,000 MB in decimal units, or 1,024 MiB in binary units.")],
  [1, 2, 5, 10, 64, 128, 512]),
 ("pressure-converter", "pressure", "Pressure Converter", "🎈", "psi", "bar",
  "Pressure Converter – PSI, bar, kPa, atm & mmHg",
  "Convert pressure between pascals, kilopascals, bar, PSI, atmospheres, mmHg and inHg. Handy for tyre pressure, weather and science. Free.",
  "Convert PSI, bar, kPa, atm and mmHg.",
  "pressure converter psi to bar bar to psi kpa atm mmhg tyre pressure",
  "Enter a pressure and choose the units. Car tyre labels often use PSI, bar or kPa.",
  [("Tyre pressure", "<p>Most car tyres are set between 30 and 35 PSI, which is about 2.1 to 2.4 bar or 207 to 241 kPa. Always use the figure on your car's door sticker or manual.</p>")],
  [("How many PSI is 1 bar?", "About 14.504 PSI.")],
  [1, 2, 10, 30, 32, 35, 100]),
 ("energy-converter", "energy", "Energy Converter", "⚡", "kcal", "kj",
  "Energy Converter – Joules, Calories, kWh & BTU",
  "Convert energy between joules, kilojoules, calories, kilocalories, watt-hours, kilowatt-hours (units) and BTU. Free online energy converter.",
  "Convert J, kJ, kcal, kWh and BTU.",
  "energy converter calories to kj joules kwh btu kcal",
  "Enter an amount of energy and choose the units. Food labels use kcal or kJ; electricity bills use kWh (units).",
  [("Calories on food labels", "<p>The \"Calories\" on food labels are kilocalories (kcal). 1 kcal = 4.184 kJ, so a 250 kcal snack is about 1,046 kJ.</p>")],
  [("What is 1 unit of electricity?", "One unit on an electricity bill is 1 kilowatt-hour (kWh), which is 3.6 million joules.")],
  [1, 10, 100, 250, 500, 1000]),
 ("power-converter", "power", "Power Converter", "🔌", "hp", "kw",
  "Power Converter – Watts, kW, Horsepower & BTU/h",
  "Convert power between watts, kilowatts, mechanical horsepower, metric horsepower (PS) and BTU per hour. Useful for engines, motors and ACs.",
  "Convert W, kW, hp, PS and BTU/h.",
  "power converter hp to kw kw to hp watts btu per hour ac ton",
  "Enter a power figure and choose the units. Car and motorbike engines are often listed in hp, PS or kW.",
  [("Air conditioner sizes", "<p>AC capacity is often given in BTU per hour or \"tons\". One ton of cooling is 12,000 BTU/h, about 3.52 kW of cooling. This is cooling output, not the electricity the AC uses.</p>")],
  [("How many kW is 100 hp?", "About 74.6 kW.")],
  [1, 10, 50, 100, 150, 200]),
 ("fuel-economy-converter", "fuel", "Fuel Economy Converter", "⛽", "kml", "l100",
  "Fuel Economy Converter – km/L, L/100 km & MPG",
  "Convert fuel economy between kilometres per litre, litres per 100 km and US or UK miles per gallon. Compare car mileage figures from any country.",
  "Convert km/L, L/100 km and US or UK mpg.",
  "fuel economy converter km per liter mpg l/100km mileage converter",
  "Enter a mileage figure and choose the units. Higher km/L or mpg means better economy; lower L/100 km means better economy.",
  [("Why L/100 km works backwards", "<p>Litres per 100 km measures how much fuel you use, not how far you go, so smaller numbers are better. 10 km/L is the same as 10 L/100 km, but 20 km/L is 5 L/100 km.</p>")],
  [("Is 15 km/L good mileage?", "15 km/L (about 35 US mpg) is good for a petrol car; small cars and hybrids can do better.")],
  [5, 8, 10, 12, 15, 20, 25]),
]

P = [
 # slug, group, a, b, title, icon, extra keywords, values
 ("kg-to-lbs", "weight", "kg", "lb", "Kg to Lbs Converter", "🏋️", "kilograms to pounds weight", [1, 2, 5, 10, 20, 50, 60, 70, 80, 100]),
 ("lbs-to-kg", "weight", "lb", "kg", "Lbs to Kg Converter", "🏋️", "pounds to kilograms weight", [1, 5, 10, 50, 100, 120, 150, 180, 200, 250]),
 ("cm-to-inches", "length", "cm", "in", "Cm to Inches Converter", "📐", "centimeters to inches", [1, 2, 5, 10, 15, 20, 30, 50, 100, 150]),
 ("inches-to-cm", "length", "in", "cm", "Inches to Cm Converter", "📐", "inches to centimeters", [1, 2, 3, 5, 6, 10, 12, 24, 32, 55]),
 ("feet-to-meters", "length", "ft", "m", "Feet to Meters Converter", "📏", "ft to m feet metres", [1, 3, 5, 6, 10, 20, 50, 100, 500, 1000]),
 ("meters-to-feet", "length", "m", "ft", "Meters to Feet Converter", "📏", "m to ft metres feet", [1, 1.5, 1.7, 2, 5, 10, 20, 50, 100, 1000]),
 ("km-to-miles", "length", "km", "mi", "Km to Miles Converter", "🛣️", "kilometers to miles", [1, 5, 10, 21.1, 42.2, 50, 100, 200, 500, 1000]),
 ("miles-to-km", "length", "mi", "km", "Miles to Km Converter", "🛣️", "miles to kilometers", [1, 3, 5, 10, 13.1, 26.2, 50, 100, 500, 1000]),
 ("celsius-to-fahrenheit", "temperature", "C", "F", "Celsius to Fahrenheit Converter", "🌡️", "c to f degrees", [-10, 0, 10, 20, 25, 30, 35, 37, 40, 100]),
 ("fahrenheit-to-celsius", "temperature", "F", "C", "Fahrenheit to Celsius Converter", "🌡️", "f to c degrees", [0, 32, 50, 68, 75, 90, 98.6, 100, 212, 350]),
 ("liters-to-gallons", "volume", "l", "gal", "Liters to Gallons Converter", "🛢️", "litres to gallons us uk", [1, 2, 5, 10, 20, 40, 50, 100, 200, 1000]),
 ("square-feet-to-square-meters", "area", "ft2", "m2", "Square Feet to Square Meters", "🏠", "sq ft to sqm flat size", [100, 500, 800, 1000, 1200, 1500, 2000, 2500, 3000, 5000]),
]

def items():
    out = []
    for (slug, g, title, icon, a, b, seo, meta, short, kw, intro, secs, faq, vals) in G:
        ua, ub = unit(g, a), unit(g, b)
        out.append(dict(type="tool", slug=slug, title=title, category="convert", icon=icon, libs=LIBS,
            seo_title=seo, meta=meta, short=short, keywords=kw, intro=intro,
            steps=["Type the value in the box.", "Choose the unit you have and the unit you want.", "Read the answer, or see the value in every unit in the table.", "Tap a row or the Copy button to copy a result."],
            sections=[(f"{ua[1]} to {ub[1]} chart", table(g, a, b, vals)), (f"1 {ua[1]} in other units", all_units_table(g, a))] + secs,
            faq=faq + [("Are the results exact?", "The converter uses the official definitions of each unit, for example 1 inch = 2.54 cm and 1 pound = 0.45359237 kg, and shows up to 6 decimal places.")],
            _app=app_js(g, a, b, vals[0] if vals[0] > 0 else 1)))
    for (slug, g, a, b, title, icon, kw, vals) in P:
        ua, ub = unit(g, a), unit(g, b)
        one = conv(g, a, b, 1)
        na, nb = ua[1].split(" (")[0], ub[1].split(" (")[0]
        if g == "temperature":
            rule = "°F = °C × 9/5 + 32" if a == "C" else "°C = (°F − 32) × 5/9"
            ex = f"For example, {fmt(vals[5])} {ua[0]} = {fmt(conv(g, a, b, vals[5]))} {ub[0]}."
        else:
            rule = f"{nb} = {na} × {fmt(one)}"
            ex = f"For example, {fmt(vals[4])} {ua[0]} × {fmt(one)} = {fmt(conv(g, a, b, vals[4]))} {ub[0]}."
        seo = f"{title} – {na}s to {nb}s Calculator & Chart"
        if len(seo) > 70: seo = f"{title} – Free Calculator & Chart"
        meta = f"Convert {na.lower()}s to {nb.lower()}s instantly. Formula: {rule}. Includes a ready conversion chart and works on any phone or computer."
        if len(meta) > 160: meta = f"Convert {na.lower()}s to {nb.lower()}s instantly with the formula and a ready conversion chart. Free and works on any device."
        out.append(dict(type="tool", slug=slug, title=title, category="convert", icon=icon, libs=LIBS,
            seo_title=seo, meta=meta, short=f"Convert {na.lower()}s to {nb.lower()}s with a ready chart.",
            keywords=f"{slug.replace('-', ' ')} {kw} convert calculator chart",
            intro=f"Type a value in {na.lower()}s to get {nb.lower()}s straight away. You can switch to any other {U[g]['name'].lower()} unit too.",
            steps=[f"Type the number of {na.lower()}s.", f"Read the answer in {nb.lower()}s.", "Use the swap button to convert the other way.", "Copy the result or use the chart below."],
            sections=[("Formula", f"<p>{rule}. {ex}</p>"), (f"{na}s to {nb}s chart", table(g, a, b, vals)), (f"1 {na} in other units", all_units_table(g, a))],
            faq=[(f"How do I convert {na.lower()}s to {nb.lower()}s?", f"Use {rule}. {ex}"),
                 ("Can I convert the other way?", f"Yes. Press the swap button to convert {nb.lower()}s to {na.lower()}s.")],
            _app=app_js(g, a, b, vals[4] if g != "temperature" else vals[5], slug)))
    return out
