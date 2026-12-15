# Unit definitions shared by the converter tools (JS) and their static tables (HTML).
# base value = inv / v  if 'inv'  else  v * f + o
U = {
 "length": {"name": "Length", "base": "m", "units": [
   ("mm", "Millimetre (mm)", 0.001), ("cm", "Centimetre (cm)", 0.01), ("m", "Metre (m)", 1), ("km", "Kilometre (km)", 1000),
   ("in", "Inch (in)", 0.0254), ("ft", "Foot (ft)", 0.3048), ("yd", "Yard (yd)", 0.9144), ("mi", "Mile (mi)", 1609.344),
   ("nmi", "Nautical mile", 1852), ("haat", "Haat / হাত (18 in)", 0.4572)]},
 "weight": {"name": "Weight", "base": "kg", "units": [
   ("mg", "Milligram (mg)", 1e-6), ("g", "Gram (g)", 0.001), ("kg", "Kilogram (kg)", 1), ("t", "Tonne (t)", 1000),
   ("oz", "Ounce (oz)", 0.028349523125), ("lb", "Pound (lb)", 0.45359237), ("st", "Stone (st)", 6.35029318),
   ("ton", "US ton", 907.18474), ("tola", "Tola / Vori (ভরি)", 0.0116638), ("seer", "Seer / সের", 0.93310), ("maund", "Maund / মণ", 37.3242)]},
 "temperature": {"name": "Temperature", "base": "C", "units": [
   ("C", "Celsius (°C)", 1, 0), ("F", "Fahrenheit (°F)", 5/9, -32*5/9), ("K", "Kelvin (K)", 1, -273.15)]},
 "area": {"name": "Area", "base": "m²", "units": [
   ("cm2", "Square centimetre (cm²)", 1e-4), ("m2", "Square metre (m²)", 1), ("km2", "Square kilometre (km²)", 1e6),
   ("ha", "Hectare (ha)", 1e4), ("ac", "Acre", 4046.8564224), ("in2", "Square inch (in²)", 0.00064516),
   ("ft2", "Square foot (ft²)", 0.09290304), ("yd2", "Square yard (yd²)", 0.83612736), ("mi2", "Square mile (mi²)", 2589988.110336),
   ("dec", "Decimal / শতাংশ", 40.468564224), ("katha", "Katha / কাঠা (720 ft²)", 720*0.09290304), ("bigha", "Bigha / বিঘা (14,400 ft²)", 14400*0.09290304)]},
 "volume": {"name": "Volume", "base": "L", "units": [
   ("ml", "Millilitre (ml)", 0.001), ("l", "Litre (L)", 1), ("m3", "Cubic metre (m³)", 1000),
   ("tsp", "Teaspoon (US)", 0.00492892159375), ("tbsp", "Tablespoon (US)", 0.01478676478125), ("floz", "Fluid ounce (US)", 0.0295735295625),
   ("cup", "Cup (US)", 0.2365882365), ("pt", "Pint (US)", 0.473176473), ("qt", "Quart (US)", 0.946352946), ("gal", "Gallon (US)", 3.785411784),
   ("galuk", "Gallon (UK)", 4.54609), ("flozuk", "Fluid ounce (UK)", 0.0284130625), ("ft3", "Cubic foot (ft³)", 28.316846592), ("in3", "Cubic inch (in³)", 0.016387064)]},
 "speed": {"name": "Speed", "base": "m/s", "units": [
   ("ms", "Metre per second (m/s)", 1), ("kmh", "Kilometre per hour (km/h)", 1/3.6), ("mph", "Mile per hour (mph)", 0.44704),
   ("kn", "Knot (kn)", 1852/3600), ("fts", "Foot per second (ft/s)", 0.3048)]},
 "time": {"name": "Time", "base": "s", "units": [
   ("ms", "Millisecond", 0.001), ("s", "Second", 1), ("min", "Minute", 60), ("h", "Hour", 3600), ("d", "Day", 86400),
   ("wk", "Week", 604800), ("mo", "Month (average)", 2629746), ("yr", "Year (365.2425 days)", 31556952)]},
 "data": {"name": "Data storage", "base": "byte", "units": [
   ("bit", "Bit", 0.125), ("B", "Byte (B)", 1), ("KB", "Kilobyte (KB)", 1e3), ("MB", "Megabyte (MB)", 1e6), ("GB", "Gigabyte (GB)", 1e9),
   ("TB", "Terabyte (TB)", 1e12), ("KiB", "Kibibyte (KiB)", 1024), ("MiB", "Mebibyte (MiB)", 1048576), ("GiB", "Gibibyte (GiB)", 1073741824), ("TiB", "Tebibyte (TiB)", 1099511627776)]},
 "pressure": {"name": "Pressure", "base": "Pa", "units": [
   ("pa", "Pascal (Pa)", 1), ("kpa", "Kilopascal (kPa)", 1000), ("bar", "Bar", 1e5), ("psi", "PSI (lb/in²)", 6894.757293168),
   ("atm", "Atmosphere (atm)", 101325), ("mmhg", "mmHg", 133.322387415), ("inhg", "inHg", 3386.389)]},
 "energy": {"name": "Energy", "base": "J", "units": [
   ("j", "Joule (J)", 1), ("kj", "Kilojoule (kJ)", 1000), ("cal", "Calorie (cal)", 4.184), ("kcal", "Kilocalorie (kcal)", 4184),
   ("wh", "Watt-hour (Wh)", 3600), ("kwh", "Kilowatt-hour (kWh, unit)", 3.6e6), ("btu", "BTU", 1055.05585262)]},
 "power": {"name": "Power", "base": "W", "units": [
   ("w", "Watt (W)", 1), ("kw", "Kilowatt (kW)", 1000), ("hp", "Horsepower (hp, mechanical)", 745.69987158227), ("ps", "Metric horsepower (PS)", 735.49875), ("btuh", "BTU per hour", 0.29307107)]},
 "fuel": {"name": "Fuel economy", "base": "km/L", "units": [
   ("kml", "Kilometres per litre (km/L)", 1), ("l100", "Litres per 100 km", None, 0, 100), ("mpg", "Miles per gallon (US)", 0.425143707), ("mpguk", "Miles per gallon (UK)", 0.354006189)]},
}

def to_base(u, v):
    if len(u) > 4 and u[4]: return u[4] / v
    return v * u[2] + (u[3] if len(u) > 3 else 0)

def from_base(u, b):
    if len(u) > 4 and u[4]: return u[4] / b
    return (b - (u[3] if len(u) > 3 else 0)) / u[2]

def unit(group, key):
    return next(u for u in U[group]["units"] if u[0] == key)

def conv(group, a, b, v):
    return from_base(unit(group, b), to_base(unit(group, a), v))

def fmt(x):
    if x == 0: return "0"
    if abs(x) >= 1e6 or abs(x) < 1e-4: return f"{x:.4g}"
    s = f"{x:,.4f}".rstrip("0").rstrip(".")
    return s

def table(group, a, b, values):
    ua, ub = unit(group, a), unit(group, b)
    rows = "".join(f"<tr><td>{fmt(v)} {ua[0]}</td><td>{fmt(conv(group, a, b, v))} {ub[0]}</td></tr>" for v in values)
    return f"<table><tr><th>{ua[1]}</th><th>{ub[1]}</th></tr>{rows}</table>"

def all_units_table(group, a, v=1):
    ua = unit(group, a)
    rows = "".join(f"<tr><td>{u[1]}</td><td>{fmt(conv(group, a, u[0], v))}</td></tr>" for u in U[group]["units"] if u[0] != a)
    return f"<table><tr><th>{fmt(v)} {ua[1]} equals</th><th>Value</th></tr>{rows}</table>"

def js():
    import json
    d = {g: {"name": x["name"], "units": [[u[0], u[1], u[2], (u[3] if len(u) > 3 else 0), (u[4] if len(u) > 4 else 0)] for u in x["units"]]} for g, x in U.items()}
    return "/* Generated by build/build.py from build/units.py. Do not edit. */\nwindow.KP_UNITS=" + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";\n"
