
# Generate all remaining Enviro product pages
import os

BASE_DIR = r"c:\Users\user\OneDrive\Desktop\enviro\products"

def product_page(slug, title, subtitle, tagline, accent_color, accent_hex, icon, badge_tags, specs, table_rows, related, cta_text, cta_gradient):
    badges = "".join([f'<span class="px-3 py-1 bg-{a}/10 text-{a} rounded-full text-xs font-bold border border-{a}/20">{t}</span>' for t,a in badge_tags])
    spec_cards = "".join([f'<div class="bg-themeBgSec border border-themeBorder rounded-2xl p-6"><div class="text-{ic} text-2xl mb-3"><i class="fa fa-{fi}"></i></div><h3 class="font-bold text-themeText mb-1">{h}</h3><p class="text-sm text-themeMuted">{d}</p></div>' for ic,fi,h,d in specs])
    table_body = "".join([f'<tr class="hover:bg-themeHover"><td class="px-6 py-3 text-themeMuted font-medium">{k}</td><td class="px-6 py-3 text-themeText">{v}</td></tr>' for k,v in table_rows])
    rel_cards = "".join([f'<a href="{rslug}" class="bg-themeBgSec border border-themeBorder rounded-2xl p-6 hover:border-{rc}/50 transition-all group"><div class="text-{rc} text-xl mb-3"><i class="fa fa-{ri}"></i></div><h3 class="font-bold text-themeText group-hover:text-{rc} transition-colors">{rn}</h3><p class="text-xs text-themeMuted mt-1">{rd}</p></a>' for rslug,rc,ri,rn,rd in related])
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title} | Enviro Technologies</title>
  <meta name="description" content="{tagline}">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>tailwind.config={{darkMode:'class',theme:{{extend:{{colors:{{themeBg:'var(--bg-color)',themeBgSec:'var(--bg-secondary)',themeCard:'var(--card-bg)',themeText:'var(--text-color)',themeMuted:'var(--text-muted)',themePrimary:'var(--primary-color)',themeSecondary:'var(--secondary-color)',themeAccent:'var(--accent-color)',themeBorder:'var(--border-color)',themeHover:'var(--hover-color)',themeNavbar:'var(--navbar-bg)',themeTextNav:'var(--nav-text)'}}}}}}}};</script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"/>
  <link rel="stylesheet" href="../css/style.css"/>
</head>
<body>
  <div class="page-loader"><div class="flex flex-col items-center"><div class="w-16 h-16 border-4 border-t-transparent border-{accent_color} rounded-full animate-spin"></div><span class="mt-4 text-white font-medium text-lg tracking-widest uppercase">Loading...</span></div></div>
  <div class="transition-overlay"></div>
  <nav class="sticky-nav z-50 transition-all duration-300"></nav>

  <section class="relative min-h-[60vh] flex items-center pt-28 pb-16 px-6 overflow-hidden bg-gradient-to-br from-[{accent_hex}15] via-[#F3FAF6] to-[#E0F2FE]">
    <div class="absolute inset-0 opacity-5 pointer-events-none" style="background-image:radial-gradient(circle at 2px 2px,{accent_hex} 1px,transparent 0);background-size:32px 32px;"></div>
    <div class="relative max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-{accent_color}/20 bg-{accent_color}/5 text-{accent_color} text-xs font-semibold uppercase tracking-wider mb-4"><i class="fa fa-{icon}"></i> Enviro Technologies</div>
        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-themeText leading-tight"><span class="text-{accent_color}">{title.split(" — ")[0]}</span></h1>
        <p class="text-lg text-themeMuted mb-2 font-semibold">{subtitle}</p>
        <p class="text-sm text-themeMuted mb-8 leading-relaxed max-w-lg">{tagline}</p>
        <div class="flex flex-wrap gap-3 mb-8">{badges}</div>
        <div class="flex gap-4">
          <a href="../contact.html" class="px-6 py-3 bg-{accent_color} hover:opacity-90 text-white font-semibold rounded-full shadow-lg text-sm uppercase tracking-wider transition-all">Request Quote</a>
          <a href="../contact.html" class="px-6 py-3 border border-themeBorder text-themeText font-semibold rounded-full hover:bg-themeHover transition-all text-sm">Download Datasheet</a>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <div class="bg-themeCard border border-themeBorder rounded-3xl p-10 shadow-2xl text-center w-72">
          <div class="w-24 h-24 bg-gradient-to-br from-{accent_color} to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"><i class="fa fa-{icon} text-white text-4xl"></i></div>
          <div class="text-sm font-bold text-themeText">{title.split(" — ")[0]}</div>
          <div class="text-xs text-themeMuted mt-1">{subtitle}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-20 px-6 max-w-7xl mx-auto">
    <div class="text-center mb-12"><span class="text-sm font-semibold uppercase tracking-wider text-{accent_color}">Technical Details</span><h2 class="text-3xl md:text-4xl font-bold mt-2">Specifications</h2></div>
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{spec_cards}</div>
  </section>

  <section class="py-16 px-6 bg-themeBgSec border-y border-themeBorder">
    <div class="max-w-5xl mx-auto">
      <h2 class="text-2xl font-bold mb-8 text-themeText">Technical Specifications</h2>
      <div class="overflow-x-auto rounded-2xl border border-themeBorder">
        <table class="w-full text-sm"><thead><tr class="bg-{accent_color}/10 border-b border-themeBorder"><th class="text-left px-6 py-4 font-bold text-themeText">Parameter</th><th class="text-left px-6 py-4 font-bold text-themeText">Specification</th></tr></thead>
        <tbody class="divide-y divide-themeBorder">{table_body}</tbody></table>
      </div>
    </div>
  </section>

  <section class="py-16 px-6 bg-gradient-to-r {cta_gradient}">
    <div class="max-w-3xl mx-auto text-center text-white">
      <h2 class="text-3xl font-extrabold mb-4">{cta_text}</h2>
      <p class="mb-8 opacity-90">Contact our engineers for product demos, custom configuration, and pricing.</p>
      <div class="flex justify-center gap-4">
        <a href="../contact.html" class="px-8 py-3 bg-white text-gray-800 font-bold rounded-full hover:opacity-90 transition-all">Get a Quote</a>
        <a href="index.html" class="px-8 py-3 border border-white text-white font-bold rounded-full hover:bg-white/10 transition-all">Browse All Products</a>
      </div>
    </div>
  </section>

  <section class="py-16 px-6 max-w-7xl mx-auto">
    <h2 class="text-2xl font-bold mb-8">Related Products</h2>
    <div class="grid md:grid-cols-3 gap-6">{rel_cards}</div>
  </section>

  <footer class="bg-themeBgSec border-t border-themeBorder py-8 px-6 text-center text-xs text-themeMuted">&copy; 2026 Enviro Technologies. All rights reserved. &nbsp;|&nbsp; <a href="../privacy.html" class="hover:text-emerald-500">Privacy Policy</a></footer>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js"></script>
  <script src="../js/main.js"></script>
</body>
</html>'''

PAGES = [
  ("envirodpms-lcd-eth.html",
   "enviroDPMS LCD ETH — Ethernet Display",
   "Ethernet-Connected LCD Clean Room Display",
   "The enviroDPMS LCD ETH integrates RJ-45 Ethernet for direct LAN/intranet connectivity. Supports web browser access to live readings, SNMP traps for IT integration, and seamless Enviro Unisoft connection over TCP/IP — ideal for pharma IT infrastructure.",
   "emerald-500","#00A651","ethernet",
   [("Ethernet","emerald-500"),("TCP/IP","sky-500"),("Web Browser","teal-500"),("SNMP Traps","purple-500")],
   [("emerald-500","ethernet","Connectivity","RJ-45 100 Mbps Ethernet. Static/DHCP IP. Web server built-in — view live data from any browser on LAN"),
    ("sky-500","display","Display","7\"/10\" TFT LCD. Same multi-parameter screen as standard LCD model"),
    ("teal-500","shield-halved","Security","HTTPS, password-protected web UI, user role management, audit trail"),
    ("purple-500","bell","Alarms","SNMP traps, email alerts, SMS gateway integration, relay output"),
    ("orange-500","database","Data Logging","Internal SD card: up to 5,00,000 records. FTP/SFTP upload to server"),
    ("red-500","bolt","Power","230 VAC ±10%, 50 Hz. Optional UPS battery backup. IP54 panel mount")],
   [("Connectivity","RJ-45 100 Mbps Ethernet"),("IP Assignment","Static / DHCP"),("Web Interface","HTTPS browser access (Chrome, Firefox)"),("Protocol","Modbus TCP, SNMP v2c, MQTT"),("Display","7\" or 10\" TFT LCD"),("Data Logging","SD Card: up to 5,00,000 records"),("Protection","IP54 front panel"),("Standards","21 CFR Part 11, GMP, ISO 14644")],
   [("envirodpms-lcd-wl.html","sky-500","wifi","enviroDPMS LCD WL","Wireless Wi-Fi connected variant — no cabling"),("envirodpms-lcd.html","emerald-500","desktop","enviroDPMS LCD","Standard RS-485 wired model"),("enviro-unisoft.html","teal-500","computer","Enviro Unisoft","Central SCADA for all networked units")],
   "Connect your clean room to your IT network seamlessly",
   "from-emerald-600 to-teal-500"
  ),

  ("envirodpms-lcd-flp.html",
   "enviroDPMS LCD FLP — Flameproof LCD Display",
   "ATEX Certified Flameproof LCD Display Unit",
   "The enviroDPMS LCD FLP is housed in a certified Ex d (flameproof) enclosure complying with ATEX Zone 1/2 and IECEx standards. Designed for pharmaceutical solvent areas, chemical process zones, and other hazardous classified locations where conventional electronics are restricted.",
   "red-500","#EF4444","fire",
   [("ATEX Zone 1/2","red-500"),("Flameproof Ex d","orange-500"),("IECEx","rose-500"),("GMP Compliant","emerald-500")],
   [("red-500","fire","ATEX Certification","Ex d IIC T4/T5 (Zone 1, Zone 2). IECEx certified. Suitable for explosive atmospheres — solvent, hydrogen, methane zones"),
    ("orange-500","display","Display","7\" TFT LCD behind certified explosion-proof glass. Readable from outside hazardous area. Anti-glare coating"),
    ("emerald-500","sliders","Parameters","Temperature, Humidity, Differential Pressure — configurable up to 6 parameters with external intrinsically safe sensors"),
    ("sky-500","network-wired","Communication","RS-485 Modbus RTU (Ex i barrier). Optional Ethernet via zener barrier. Isolated from hazardous zone"),
    ("purple-500","bell","Alarms","Intrinsically safe relay output (Ex ia). Alarm via certified beeper and flashing indicator"),
    ("teal-500","weight-hanging","Enclosure","Cast aluminum flameproof housing. IP66/IP67. Stainless steel hardware. Certified to IEC 60079-1")],
   [("ATEX Certification","Ex d IIC T4 Gb / Ex d IIC T5 Gb"),("Zone","Zone 1 and Zone 2"),("IECEx","IECEx certified"),("Display","7\" TFT LCD (flameproof glass)"),("Parameters","Up to 6 (via IS barriers)"),("Communication","RS-485 Modbus RTU (with IS barrier)"),("Enclosure","Cast Aluminum, IP66/IP67"),("Temperature Rating","T4 (-20°C to +40°C ambient)")],
   [("envirodpms-led-flp.html","orange-500","lightbulb","enviroDPMS LED FLP","Flameproof LED variant for wide-area hazardous zone visibility"),("flameproof-indicators.html","red-500","gauge-high","Flameproof Indicators","Stand-alone Ex d process indicators"),("universal-controllers.html","purple-500","sliders","Universal Controllers","Multi-function process controllers")],
   "Safe monitoring in explosive atmospheres — zero compromise",
   "from-red-600 to-orange-500"
  ),

  ("envirodpms-led-flp.html",
   "enviroDPMS LED FLP — Flameproof LED Display",
   "ATEX Certified High-Brightness LED for Hazardous Areas",
   "The enviroDPMS LED FLP combines the wide-area visibility of LED matrix display technology with full ATEX Zone 1/2 flameproof certification. Ideal for large hazardous processing bays where operators need to read environmental parameters from a distance in potentially explosive atmospheres.",
   "orange-500","#F97316","fire-flame-curved",
   [("ATEX Zone 1/2","orange-500"),("Ex d LED","red-500"),("15m Viewing","amber-500"),("IECEx","rose-500")],
   [("orange-500","fire","ATEX / IECEx","Ex d IIC T4/T5, Zone 1 & Zone 2. IECEx certified. Approved for Group IIA, IIB, IIC explosive gas atmospheres"),
    ("amber-500","eye","LED Display","High-brightness tri-color LED matrix. Viewing distance: up to 15m. Character height 80–150mm. Color alarm indication: Green/Yellow/Red"),
    ("emerald-500","sliders","Parameters","T, RH, Differential Pressure, CO₂. Scrolling display of up to 6 parameters. Configurable scroll speed"),
    ("sky-500","network-wired","Communication","RS-485 Modbus RTU slave via certified IS barrier. Compatible with enviroDPMS LCD master or Enviro Unisoft"),
    ("teal-500","weight-hanging","Enclosure","Stainless steel SS316 / GRP FRP housing. IP66/IP67. Suitable for corrosive and dusty environments"),
    ("purple-500","bell","Alarms","Colour alarm on LED display. Optional certified Ex d buzzer. Relay output via IS barrier")],
   [("ATEX Certification","Ex d IIC T4/T5 Gb"),("Zone","Zone 1 and Zone 2"),("Display","High-Brightness LED Matrix"),("Viewing Distance","Up to 15 meters"),("Enclosure","SS316 or GRP, IP66/IP67"),("Communication","RS-485 Modbus RTU (IS barrier)"),("Alarm","Tri-color LED + optional Ex d buzzer"),("Standards","ATEX, IECEx, IS 13947, IEC 60079-1")],
   [("envirodpms-lcd-flp.html","red-500","desktop","enviroDPMS LCD FLP","Flameproof version with LCD touchscreen"),("envirodpms-led.html","amber-500","lightbulb","enviroDPMS LED","Standard LED display (non-hazardous areas)"),("flameproof-indicators.html","orange-500","gauge-high","Flameproof Indicators","Certified process indicator for Ex areas")],
   "High-visibility monitoring — even in Zone 1 hazardous areas",
   "from-orange-600 to-red-500"
  ),

  ("envirodpms-round.html",
   "enviroDPMS Round — Round LCD Display",
   "Circular Form-Factor Clean Room Display Unit",
   "The enviroDPMS Round is designed to fit into standard 150mm or 200mm conduit/ceiling knockout openings in clean room constructions. Its circular form factor enables flush-mount integration into false ceilings, AHU panels, and modular wall systems without modifying the aesthetic of ISO-classified environments.",
   "teal-500","#14B8A6","circle-dot",
   [("Round Form Factor","teal-500"),("Flush Mount","emerald-500"),("Ceiling/Wall","sky-500"),("ISO Class 5–8","purple-500")],
   [("teal-500","circle-dot","Form Factor","Circular housing: 150mm or 200mm diameter. Designed for standard conduit knock-outs in clean room panels and ceilings. Flush-mount bezel"),
    ("emerald-500","display","Display","4.3\" round TFT LCD. Displays 2–4 parameters simultaneously. Backlit for clean room lighting conditions"),
    ("sky-500","sliders","Parameters","Temperature & Humidity (standard), optional Differential Pressure, CO₂ add-on sensor"),
    ("purple-500","network-wired","Communication","RS-485 Modbus RTU. Daisy-chain support up to 32 units on single bus. Connects to enviroDPMS LCD master"),
    ("orange-500","paint-brush","Design","White gloss ABS housing rated IP54 (front). Flush with wall/ceiling surface. Hygienic, cleanable surface — no ledges or crevices"),
    ("red-500","bell","Alarms","LED ring indication (green/yellow/red). Silent alarm with RS-485 flag. Optional buzzer")],
   [("Form Factor","Round, 150mm or 200mm diameter"),("Display","4.3\" Round TFT LCD"),("Parameters","T/RH standard; DP, CO₂ optional"),("Communication","RS-485 Modbus RTU"),("Mounting","Flush ceiling/wall mount"),("Protection","IP54 front"),("Housing","White gloss ABS"),("Standards","GMP, ISO 14644")],
   [("envirodpms-lcd.html","emerald-500","desktop","enviroDPMS LCD","Full-featured rectangular LCD master unit"),("envirodpms-annunciator.html","purple-500","triangle-exclamation","enviroANNUNCIATOR","Multi-point alarm annunciator panel"),("enviro-unisoft.html","teal-500","computer","Enviro Unisoft","Central monitoring SCADA software")],
   "Clean room monitoring that blends into your architecture",
   "from-teal-600 to-emerald-500"
  ),

  ("envirodpms-annunciator.html",
   "enviroANNUNCIATOR — Multi-Point Alarm Annunciator",
   "Window-Type Annunciator for Clean Room Alarms",
   "The enviroANNUNCIATOR is a 16/24/32-point window-type annunciator panel specifically designed for pharmaceutical clean room alarm management. Each window displays the alarm tag, parameter name, and status — complying with ISA-18.1 and NAMUR NE 44 standards for alarm management.",
   "purple-500","#A855F7","triangle-exclamation",
   [("16/24/32 Points","purple-500"),("ISA-18.1","rose-500"),("NAMUR NE44","pink-500"),("Relay Outputs","orange-500")],
   [("purple-500","triangle-exclamation","Annunciator Points","16, 24, or 32 backlit windows. Each window: engraved tag name, two-color LED backlit (normal=off/green, alarm=flashing red/amber)"),
    ("rose-500","sliders","Logic","ISA-18.1 compliant alarm logic: First-Out, First-Up, grouped alarms. Configurable acknowledge/reset sequences"),
    ("orange-500","arrows-up-down","Inputs","Digital inputs (24 VDC, 110 VAC, or volt-free contact). Compatible with all enviroDPMS sensor outputs and third-party systems"),
    ("sky-500","plug","Outputs","Per-point relay output (SPDT, 2A 230VAC). Common alarm relay. Hooter/strobe output relay"),
    ("emerald-500","file-text","Logging","Event log with timestamp for last 10,000 alarm events. USB export. Printer port (optional)"),
    ("teal-500","weight-hanging","Enclosure","19\" rack-mount or wall-mount panel. Sheet metal powder-coated housing. IP42 (indoor clean room use)")],
   [("Annunciator Points","16 / 24 / 32 windows"),("Alarm Logic","ISA-18.1, NAMUR NE44"),("Input Type","24VDC, 110VAC, or dry contact"),("Relay Output","SPDT per point (2A, 230VAC)"),("Event Log","10,000 events with timestamp"),("Mounting","19\" rack or wall mount"),("Protection","IP42"),("Standards","ISA-18.1, NAMUR NE44, GMP")],
   [("envirodpms-lcd.html","emerald-500","desktop","enviroDPMS LCD","Full monitoring display with built-in alarm management"),("enviroscan.html","sky-500","chart-line","enviroSCAN","Multi-channel data logger with alarm outputs"),("enviro-unisoft.html","teal-500","computer","Enviro Unisoft","Central SCADA — acknowledges and logs all annunciator alarms")],
   "Never miss a critical alarm — 100% alarm visibility guaranteed",
   "from-purple-600 to-pink-500"
  ),
]

for filename, *args in PAGES:
    html = product_page(filename, *args)
    path = os.path.join(BASE_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Created: {filename}")

print("Done!")
