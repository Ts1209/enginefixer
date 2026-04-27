export type Difficulty = "easy" | "moderate" | "advanced";

export interface PartItem {
  name: string;
  detail?: string;
  options?: string[];
}

export interface MaintenanceTopic {
  id: string;
  title: string;
  short: string;
  icon: string;
  difficulty: Difficulty;
  timeMinutes: number;
  intervalHours: number;
  tools: string[];
  parts: PartItem[];
  steps: string[];
  tips: string[];
}

export interface Symptom {
  id: string;
  title: string;
  short: string;
  icon: string;
  causes: { cause: string; fix: string }[];
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecGroup {
  title: string;
  rows: SpecRow[];
}

export const ENGINE_TYPES = [
  "Lawn Mower",
  "String Trimmer",
  "Chainsaw",
  "Generator",
  "Pressure Washer",
  "Snow Blower",
  "Tiller / Cultivator",
  "Leaf Blower",
  "Outboard Motor",
  "ATV / Dirt Bike",
  "Go-Kart",
  "Other",
];

export const BRANDS = [
  "Honda",
  "Briggs & Stratton",
  "Kohler",
  "Tecumseh",
  "Kawasaki",
  "Yamaha",
  "Subaru",
  "Stihl",
  "Husqvarna",
  "Echo",
  "Generac",
  "Toro",
  "Craftsman",
  "Predator",
  "Other",
];

export const TOPICS: MaintenanceTopic[] = [
  {
    id: "spark-plug",
    title: "Spark Plug Service",
    short: "Inspect, gap, and replace the plug",
    icon: "zap",
    difficulty: "easy",
    timeMinutes: 15,
    intervalHours: 100,
    tools: [
      "Spark plug socket (5/8\" or 13/16\")",
      "Ratchet with 6\" extension",
      "Wire feeler gauge",
      "Clean shop rag",
    ],
    parts: [
      {
        name: "Spark plug (4-stroke)",
        detail: "Most mowers, generators, snow blowers, pressure washers",
        options: ["NGK BPR6ES", "Champion RJ19LM", "Bosch WSR6F", "Autolite 3924"],
      },
      {
        name: "Spark plug (2-stroke)",
        detail: "Trimmers, blowers, chainsaws",
        options: ["NGK BPMR7A", "Champion RCJ7Y", "NGK BMR6A"],
      },
      {
        name: "Anti-seize compound",
        detail: "Pea-sized dab on threads — optional but helps next time out",
      },
    ],
    steps: [
      "Let the engine cool completely. A hot plug strips threads in aluminum heads.",
      "Pull the spark plug boot straight off — do not yank the wire.",
      "Brush dirt away from the plug base so nothing falls into the cylinder.",
      "Loosen with a spark plug socket. Lift the plug straight out.",
      "Read the tip: light tan = healthy, black/oily = rich or worn rings, white = lean or overheating.",
      "Check the gap with a feeler gauge. Most small engines run 0.020\" – 0.030\" — verify in your manual.",
      "Adjust by gently bending the side electrode against a hard surface.",
      "Hand-thread the new or cleaned plug all the way in. If it binds, stop and re-start it.",
      "Snug with the socket — about 1/8 to 1/4 turn past finger-tight on a used gasket.",
      "Reattach the boot until you hear or feel it click on.",
    ],
    tips: [
      "Never gap iridium plugs by force — replace if the gap is wrong.",
      "A wet plug after several pulls usually means the engine is flooded, not broken.",
      "Replace yearly on equipment used hard, every other year on light-use machines.",
    ],
  },
  {
    id: "oil-change",
    title: "Engine Oil Change",
    short: "Drain, refill, and check level on 4-stroke engines",
    icon: "droplet",
    difficulty: "easy",
    timeMinutes: 20,
    intervalHours: 50,
    tools: [
      "Drain pan",
      "Funnel",
      "Socket or wrench for drain plug",
      "Shop rags",
      "Dipstick or oil fill cap",
    ],
    parts: [
      {
        name: "4-stroke engine oil",
        detail: "16–22 oz capacity for most small engines",
        options: [
          "SAE 30 (warm-weather use)",
          "10W-30 (cold or year-round)",
          "Briggs 100005 SAE 30",
          "Honda HP4M 10W-30",
          "Kohler PRO 10W-30",
        ],
      },
      {
        name: "Crush washer",
        detail: "Replace if your drain plug uses one (Honda, some Kohler)",
      },
    ],
    steps: [
      "Run the engine for 2–3 minutes so the oil flows easily, then shut off.",
      "Disconnect the spark plug wire as a safety step.",
      "Position the equipment so the drain plug is over a drain pan. Tip mowers with the air filter UP.",
      "Remove the dipstick or oil fill cap to break the vacuum.",
      "Open the drain plug and let oil flow until it slows to drips (5–10 minutes).",
      "Wipe the plug, replace the crush washer if used, and reinstall snug — do not over-torque.",
      "Add the manufacturer-spec oil through the fill port. Most small engines hold 16–22 oz.",
      "Check the dipstick: wipe, reinsert without screwing in, pull and read. Fill to the FULL mark.",
      "Reconnect the spark plug wire and run the engine for 1 minute.",
      "Recheck the level after the engine sits for 2 minutes. Top up if needed.",
    ],
    tips: [
      "SAE 30 is fine above 40°F. Use 10W-30 for cold starts or year-round.",
      "Synthetic oil is OK in air-cooled engines and tolerates heat better.",
      "Recycle used oil — most auto parts stores accept it free.",
    ],
  },
  {
    id: "air-filter",
    title: "Air Filter Service",
    short: "Clean foam or replace paper elements",
    icon: "wind",
    difficulty: "easy",
    timeMinutes: 10,
    intervalHours: 25,
    tools: ["Screwdriver", "Mild dish soap", "Bucket", "Clean rags"],
    parts: [
      {
        name: "Paper air filter element",
        detail: "Match by engine model number stamped on the shroud",
        options: [
          "Briggs 491588S (Intek)",
          "Briggs 593260",
          "Honda 17211-ZL8-023 (GCV160)",
          "Kohler 14 083 01-S",
        ],
      },
      {
        name: "Foam pre-cleaner wrap",
        detail: "Wraps the paper element on dirty-job engines",
      },
      {
        name: "Foam filter oil",
        detail: "K&N or any generic foam-element oil",
      },
    ],
    steps: [
      "Locate the air filter cover — usually a black plastic shroud held by a knob, clip, or single screw.",
      "Note the orientation of the filter as you remove it.",
      "Paper filter: tap gently on a hard surface to release dust. Hold up to a light — if you cannot see light through it, replace it.",
      "Foam filter: wash in warm soapy water, rinse, and squeeze (do not wring) until dry.",
      "Once dry, work a small amount of clean engine oil into the foam, then squeeze out the excess.",
      "Wipe the inside of the air box with a clean rag — do not use compressed air toward the carb.",
      "Reinstall the filter in the same orientation and replace the cover.",
    ],
    tips: [
      "Dusty conditions (mowing, tilling) cut filter life in half — check every use.",
      "Never run the engine with no filter, even briefly. Dust kills engines fast.",
      "If a paper filter is oil-soaked, also check the breather and oil level.",
    ],
  },
  {
    id: "fuel-system",
    title: "Fuel System Service",
    short: "Drain old gas, replace filter, check lines",
    icon: "droplet",
    difficulty: "moderate",
    timeMinutes: 30,
    intervalHours: 100,
    tools: [
      "Drain container",
      "Pliers for hose clamps",
      "Pinch-off pliers (or clamp)",
      "Flashlight",
    ],
    parts: [
      {
        name: "In-line fuel filter",
        detail: "Most small engines use 1/4\" hose",
        options: ["WIX 33002", "NAPA 3032", "Briggs 691035", "Stens 120-436"],
      },
      {
        name: "Tygon-style fuel line",
        detail: "1/4\" ID for most engines, 3mm or 4mm for trimmers",
      },
      {
        name: "Fresh fuel",
        detail: "Ethanol-free preferred",
        options: ["TruFuel 4-Cycle", "Stihl MotoMix (2-stroke)", "Husqvarna XP+ (2-stroke)"],
      },
      {
        name: "Fuel stabilizer",
        options: ["STA-BIL Storage", "Sea Foam SF-16", "STA-BIL 360 Marine"],
      },
    ],
    steps: [
      "Work outdoors — gasoline vapors are flammable and toxic.",
      "Pinch off the fuel line near the tank with a pinch-off tool or strong clamp.",
      "Place a container under the carburetor bowl. Loosen the bowl bolt or open the drain screw to empty old fuel.",
      "Inspect the fuel line for cracks, swelling, or stickiness. Soft, gummy lines must be replaced.",
      "If equipped, swap the in-line fuel filter — note the flow arrow direction.",
      "Empty stale gas from the tank through the line, or siphon it out. Dispose of old fuel safely.",
      "Refill with fresh ethanol-free gas if available, plus stabilizer.",
      "Release the pinch-off tool and prime the carburetor (3 pumps for primer bulb engines).",
    ],
    tips: [
      "Ethanol gas absorbs water and gums up carbs in 30–60 days. Use stabilizer always.",
      "If a fuel line is sticky inside, it will keep failing — replace it now.",
      "Most small engine fuel lines are 1/4\" ID Tygon-style — bring the old one to match.",
    ],
  },
  {
    id: "carburetor",
    title: "Carburetor Clean",
    short: "Clear varnish from jets and bowl",
    icon: "filter",
    difficulty: "advanced",
    timeMinutes: 60,
    intervalHours: 200,
    tools: [
      "Phillips and flathead screwdrivers",
      "Socket set",
      "Carburetor cleaner spray",
      "Fine wire (single strand from a brake cable)",
      "Compressed air (low pressure)",
      "Camera (phone) to document layout",
    ],
    parts: [
      {
        name: "Carburetor rebuild kit",
        detail: "Match to engine model (gaskets, needle, float)",
        options: ["Briggs 796184", "Briggs 696981", "Honda 16100-Z0L-862 (GX160)", "Kohler 24 757 03-S"],
      },
      {
        name: "Aerosol carb cleaner",
        options: ["Berryman B-12 Chemtool", "Gumout Carb & Choke", "CRC Carb Cleaner"],
      },
      { name: "Fresh fuel" },
    ],
    steps: [
      "Photograph the carburetor from multiple angles BEFORE removing anything. Linkages are easy to misroute.",
      "Shut the fuel valve, disconnect the fuel line, throttle, and choke linkages.",
      "Remove the carburetor mounting bolts and pull it free. Note gasket placement.",
      "Drain remaining fuel from the bowl. Remove the bowl bolt — many are also the main jet, so handle gently.",
      "Spray carb cleaner through every passage. Pass fine wire through the main jet, idle jet, and the small holes in the bowl bolt.",
      "Replace the bowl gasket, float needle, and any o-rings included in the rebuild kit.",
      "Reassemble in reverse order using your photos as reference. Reinstall linkages exactly as found.",
      "Refill with fresh fuel, prime, and start. Adjust idle screw for smooth idle if equipped.",
    ],
    tips: [
      "If the engine still runs rough after cleaning, the carb body may be corroded — a new aftermarket carb is often cheap and easier than rebuilding.",
      "NEVER use carb cleaner on rubber or plastic components — it dissolves them.",
      "Wear safety glasses — pressurized fuel and cleaner WILL spray.",
    ],
  },
  {
    id: "recoil",
    title: "Pull-Cord Repair",
    short: "Replace a broken or frayed recoil rope",
    icon: "rotate-cw",
    difficulty: "moderate",
    timeMinutes: 45,
    intervalHours: 0,
    tools: [
      "Socket set",
      "Pliers",
      "Lighter or matches (to seal rope ends)",
      "Safety glasses",
    ],
    parts: [
      {
        name: "Starter rope",
        detail: "Match diameter to OEM (3.5mm, 4mm, or 5mm)",
        options: [
          "3.5mm pre-cut Honda HRR / GCV",
          "4mm bulk roll for B&S, Kohler",
          "5mm for larger engines",
        ],
      },
    ],
    steps: [
      "Unscrew the recoil starter assembly from the engine and lay on a workbench.",
      "If the old rope is intact, pull it fully out, then clamp the pulley with locking pliers to hold tension.",
      "Pry the knot out of the handle and remove the old rope.",
      "If the spring is unwound, wind the pulley clockwise (most engines) until you feel firm tension, then back off one notch and align the rope hole with the housing eyelet.",
      "Singe each rope end with a flame and roll smooth so it threads cleanly.",
      "Pass the new rope through the housing, then through the pulley, and tie a tight knot. Trim excess.",
      "Pull the rope through the handle, tie a knot inside the handle, and seat it.",
      "Slowly release the pulley clamp — the rope should retract fully and snap.",
      "Reinstall the recoil on the engine and test. The handle should pull smoothly and return all the way.",
    ],
    tips: [
      "If the pulley spring is broken (engine pulls but handle doesn't return), replace the entire pulley assembly — the spring is dangerous to handle alone.",
      "Use the SAME diameter rope. Too thick binds; too thin breaks fast.",
      "Always wear safety glasses when working with the recoil spring.",
    ],
  },
  {
    id: "battery",
    title: "Battery & Charging",
    short: "Test, clean terminals, and store right",
    icon: "battery-charging",
    difficulty: "easy",
    timeMinutes: 20,
    intervalHours: 0,
    tools: [
      "Multimeter",
      "Wire brush or terminal cleaner",
      "Baking soda + water",
      "Battery tender / float charger",
    ],
    parts: [
      {
        name: "Distilled water",
        detail: "Flooded lead-acid only — never use tap water",
      },
      {
        name: "Anti-corrosion terminal spray",
        options: [
          "CRC Battery Terminal Protector",
          "NOCO NCP2 Battery Terminal Cleaner",
          "Permatex 80370 Dielectric grease",
        ],
      },
    ],
    steps: [
      "With the engine off, set a multimeter to DC volts and check across the battery posts.",
      "12.6V or higher = healthy. 12.2V = ~50% charge. Below 12.0V = needs charging or replacement.",
      "Remove cables (NEGATIVE first) and clean posts and terminals with a wire brush.",
      "Mix baking soda and water and brush over the post bases to neutralize acid corrosion. Wipe dry.",
      "Reattach cables (POSITIVE first), tighten snug — overtightening cracks the post base.",
      "Coat terminals with anti-corrosion spray or dielectric grease.",
      "Start the engine and re-test across the battery — it should now read 13.5V – 14.7V (charging).",
      "If it reads under 13.0V running, suspect the stator or rectifier.",
    ],
    tips: [
      "A battery left below 12V for weeks will sulfate and may not recover.",
      "Use a maintainer (1A trickle) over winter — do not use a high-amp charger on small batteries.",
      "Store batteries off concrete on a wood shelf in a temperature-stable space.",
    ],
  },
  {
    id: "storage",
    title: "Off-Season Storage",
    short: "Prep your equipment so it starts in the spring",
    icon: "archive",
    difficulty: "easy",
    timeMinutes: 30,
    intervalHours: 0,
    tools: ["Funnel", "Drain pan", "Clean rags"],
    parts: [
      {
        name: "Fuel stabilizer",
        options: ["STA-BIL Storage", "STA-BIL 360 Marine", "Sea Foam SF-16"],
      },
      {
        name: "Fresh engine oil",
        detail: "End-of-season change before storage",
      },
      {
        name: "Fogging oil",
        detail: "Optional — for long-term (3+ months) storage",
        options: ["STA-BIL Fogging Oil", "Marvel Mystery Oil"],
      },
    ],
    steps: [
      "Decide: stabilize OR drain. Both work; never leave untreated gas.",
      "STABILIZE: add fuel stabilizer at the bottle's dose, then run the engine 5 minutes so treated fuel reaches the carb.",
      "DRAIN: shut the fuel valve, run the engine until it dies, then drain the bowl through the carb drain screw.",
      "Change the oil while the engine is still warm — old oil holds acids that pit cylinders over winter.",
      "Remove the spark plug, squirt 1 teaspoon of oil into the cylinder, and pull the cord 3–4 times to coat.",
      "Reinstall the plug but leave the wire disconnected as a safety reminder.",
      "Clean the equipment, scrape grass and debris off, and lightly oil exposed metal.",
      "Disconnect the battery if equipped, top-charge, and store on a maintainer.",
      "Cover loosely. Mice love stored equipment — moth balls or peppermint deter them.",
    ],
    tips: [
      "Spring start trouble is almost always old fuel. Never skip storage prep.",
      "Pull the cord slowly until you feel resistance (compression stroke) and leave it there — keeps moisture out.",
      "Tag the unit with the storage date so you remember to check fluids before use.",
    ],
  },
];

export const SYMPTOMS: Symptom[] = [
  {
    id: "wont-start",
    title: "Engine Won't Start",
    short: "No fire, no go, even with a fresh pull",
    icon: "x-octagon",
    causes: [
      {
        cause: "No fuel reaching the carburetor",
        fix: "Check the tank, open the fuel valve, prime 3–5 times, and confirm the fuel line is not pinched or clogged.",
      },
      {
        cause: "No spark",
        fix: "Pull the plug, ground it against the head, and crank. No spark = bad plug, fouled coil, or kill switch shorted.",
      },
      {
        cause: "Flooded engine",
        fix: "Hold the throttle wide open and pull 5–10 times with no choke to clear excess fuel, or remove the plug and dry it.",
      },
      {
        cause: "No compression",
        fix: "If the pull cord feels loose with no resistance, suspect a broken valve, blown gasket, or stuck rings.",
      },
      {
        cause: "Safety interlock engaged",
        fix: "Mowers: check the operator-presence handle. Generators: check low-oil shutoff. Snow blowers: confirm key is in.",
      },
    ],
  },
  {
    id: "hard-start",
    title: "Hard to Start",
    short: "Catches after many pulls or needs lots of choke",
    icon: "alert-triangle",
    causes: [
      {
        cause: "Stale or watered fuel",
        fix: "Drain the tank and carb bowl, refill with fresh fuel, and add stabilizer.",
      },
      {
        cause: "Worn spark plug",
        fix: "Replace the plug and verify the gap. A weak plug needs lots of choke to fire.",
      },
      {
        cause: "Dirty air filter",
        fix: "Clean or replace the filter — a clogged filter makes the engine run rich and hard to start.",
      },
      {
        cause: "Carburetor partially gummed",
        fix: "Remove the carb bowl, spray carb cleaner through the jets, and reinstall.",
      },
    ],
  },
  {
    id: "runs-rough",
    title: "Runs Rough or Surges",
    short: "Hunts up and down, stalls under load",
    icon: "activity",
    causes: [
      {
        cause: "Lean condition from a partially clogged main jet",
        fix: "Clean the carburetor — the surging is the governor compensating for fuel starvation.",
      },
      {
        cause: "Vacuum leak",
        fix: "Check the carb mounting gasket, intake gasket, and oil fill cap for leaks. Spray carb cleaner around joints — RPM change confirms a leak.",
      },
      {
        cause: "Dirty air filter",
        fix: "Clean or replace it. Surging often clears immediately.",
      },
      {
        cause: "Sticky governor linkage",
        fix: "Spray the linkage with carb cleaner and work it by hand until it moves freely.",
      },
    ],
  },
  {
    id: "smoking",
    title: "Engine Smokes",
    short: "Blue, white, or black smoke from the exhaust",
    icon: "cloud",
    causes: [
      {
        cause: "BLUE smoke = burning oil",
        fix: "Check oil level (overfilled?), check for tipped storage, or worn rings. 2-stroke: check fuel/oil ratio.",
      },
      {
        cause: "WHITE smoke = water or coolant",
        fix: "Likely water in fuel or, on liquid-cooled engines, head gasket. Drain fuel and try fresh gas first.",
      },
      {
        cause: "BLACK smoke = too rich",
        fix: "Air filter clogged, choke stuck on, or carb flooding. Check filter first, then carb float and needle.",
      },
      {
        cause: "Engine recently tipped",
        fix: "Run for 5–10 minutes upright. Smoke from oil in the cylinder usually clears.",
      },
    ],
  },
  {
    id: "low-power",
    title: "Loss of Power Under Load",
    short: "Bogs down when cutting, climbing, or working hard",
    icon: "trending-down",
    causes: [
      {
        cause: "Restricted air flow",
        fix: "Clean the air filter, the cooling fins, and the muffler / spark arrestor screen.",
      },
      {
        cause: "Carbon buildup in the exhaust",
        fix: "Remove the muffler and clean the exhaust port with a wooden stick (NOT metal — it will scratch the cylinder).",
      },
      {
        cause: "Weak spark",
        fix: "Replace the spark plug. Old plugs fire fine at idle but break down under cylinder pressure.",
      },
      {
        cause: "Wrong fuel mix (2-stroke)",
        fix: "Verify the oil ratio (usually 50:1 modern, 32:1 older). Too much oil fouls; too little seizes.",
      },
    ],
  },
  {
    id: "overheating",
    title: "Engine Overheats",
    short: "Dies when hot, restarts after cooling",
    icon: "thermometer",
    causes: [
      {
        cause: "Cooling fins clogged",
        fix: "Remove the engine shroud and clear grass, dust, and debris from cylinder fins.",
      },
      {
        cause: "Low oil",
        fix: "Check level. Many engines have low-oil shutoff — others just seize.",
      },
      {
        cause: "Lean fuel mixture",
        fix: "Lean burns hotter. Clean the carb, check for vacuum leaks, verify the air filter is not collapsed.",
      },
      {
        cause: "Wrong heat-range spark plug",
        fix: "Use the manufacturer-spec plug — a hotter plug than spec causes pre-ignition and overheating.",
      },
    ],
  },
  {
    id: "leaking",
    title: "Leaking Oil or Fuel",
    short: "Wet spots under the engine after sitting",
    icon: "droplets",
    causes: [
      {
        cause: "FUEL — leaking carburetor bowl gasket",
        fix: "Remove the bowl, replace the gasket and o-ring, and reinstall.",
      },
      {
        cause: "FUEL — sticky float / needle",
        fix: "Tap the carb gently with a screwdriver handle. If that stops the leak, the float needle is stuck — clean or replace.",
      },
      {
        cause: "OIL — overfilled",
        fix: "Drain to the FULL line. Oil pushed past the breather will look like a leak.",
      },
      {
        cause: "OIL — crankshaft seal",
        fix: "Wet, dirty oil at the PTO end means a worn seal — replace and check the shaft for grooves.",
      },
    ],
  },
  {
    id: "vibration",
    title: "Excessive Vibration",
    short: "Feels rougher than normal at any speed",
    icon: "alert-circle",
    causes: [
      {
        cause: "Loose or damaged blade / impeller",
        fix: "Stop immediately. Inspect for damage, sharpen or replace, and confirm balance.",
      },
      {
        cause: "Loose engine mounting bolts",
        fix: "Check all engine mount bolts and tighten to spec.",
      },
      {
        cause: "Bent crankshaft (after impact)",
        fix: "Pull the blade and check shaft runout. A bent shaft must be replaced — do NOT straighten.",
      },
      {
        cause: "Loose flywheel key",
        fix: "Common after sudden blade impacts. Pull the flywheel and inspect the key — replace if sheared.",
      },
    ],
  },
];

export const SPECS: SpecGroup[] = [
  {
    title: "Spark Plug Gap (typical)",
    rows: [
      { label: "Briggs & Stratton", value: '0.030"' },
      { label: "Honda GX series", value: '0.028"–0.031"' },
      { label: "Kohler Courage / Command", value: '0.030"' },
      { label: "Tecumseh", value: '0.030"' },
      { label: "Stihl trimmer/saw", value: '0.020"' },
      { label: "Husqvarna 2-stroke", value: '0.020"' },
      { label: "Generac generator", value: '0.030"' },
    ],
  },
  {
    title: "Engine Oil — 4-Stroke",
    rows: [
      { label: "Above 40°F (4°C)", value: "SAE 30" },
      { label: "All-temperature", value: "10W-30" },
      { label: "Below 0°F (-18°C)", value: "5W-30 synthetic" },
      { label: "Mower capacity", value: "16–22 oz typical" },
      { label: "Generator capacity", value: "20–32 oz typical" },
      { label: "Change interval", value: "First 5 hr, then every 50 hr" },
    ],
  },
  {
    title: "Fuel Mix — 2-Stroke",
    rows: [
      { label: "Modern Stihl, Husqvarna, Echo", value: "50:1 (2.6 oz / gal)" },
      { label: "Older 2-stroke (pre-2000)", value: "32:1 (4 oz / gal)" },
      { label: "Vintage / break-in", value: "16:1 (8 oz / gal)" },
      { label: "Premix shelf life", value: "30 days max" },
      { label: "Octane minimum", value: "87 (89 preferred ethanol-free)" },
    ],
  },
  {
    title: "Service Intervals",
    rows: [
      { label: "Air filter — check", value: "Every use" },
      { label: "Air filter — replace", value: "25–50 hr" },
      { label: "Oil change", value: "50 hr or yearly" },
      { label: "Spark plug", value: "100 hr or yearly" },
      { label: "Fuel filter", value: "100 hr" },
      { label: "Carb clean", value: "200 hr or as needed" },
      { label: "Off-season prep", value: "Yearly" },
    ],
  },
  {
    title: "Common Tools to Keep Around",
    rows: [
      { label: "Spark plug socket", value: '5/8" + 13/16"' },
      { label: "Sockets metric & SAE", value: "8–17 mm / 1/4–3/4\"" },
      { label: "Feeler gauge", value: '0.020–0.030"' },
      { label: "Drain pan", value: "2 qt minimum" },
      { label: "Funnel set", value: "Small + flexible neck" },
      { label: "Pinch-off pliers", value: "For fuel lines" },
      { label: "Multimeter", value: "DC volts + continuity" },
      { label: "Carb cleaner", value: "1 spray can" },
    ],
  },
];

export function getTopic(id: string): MaintenanceTopic | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function getSymptom(id: string): Symptom | undefined {
  return SYMPTOMS.find((s) => s.id === id);
}
