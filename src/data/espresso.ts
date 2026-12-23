export type MachineCategory = 'machine' | 'grinder';
export type BoilerArchitecture = 'thermoblock' | 'single-boiler' | 'hx' | 'dual-boiler' | 'grinder';
export type HeatupTolerance = 'fast' | 'medium' | 'patient';
export type RoastProfile = 'dark' | 'medium' | 'light';

export interface EspressoGear {
  id: string;
  name: string;
  shortName: string;
  brand: string;
  category: MachineCategory;
  boilerType: BoilerArchitecture;
  boilerLabel: string;
  heatupMin: number;
  heatupDisplay: string;
  portafilterMm: number | null;
  burrMm: number | null;
  burrType: string;
  hasPid: boolean;
  pidNote: string;
  opvBar: number | null;
  opvNote: string;
  steamPower: string;
  steamTempF: number | null;
  brewTempF: number | null;
  waterTankL: number | null;
  wattageW: number;
  circuitNote: string;
  msrpTier: string;
  budgetFloorUsd: number;
  budgetCeilingUsd: number;
  affiliateSlug: 'breville' | 'profitec' | 'lelit' | 'gaggia' | 'df64' | 'scale';
  bestFor: string;
  roastSweetSpot: RoastProfile[];
  maxConsecutiveMilkDrinks: number;
  strengths: string[];
  walkAwayIf: string[];
}

export const ESPRESSO_GEAR: EspressoGear[] = [
  {
    id: 'breville-bambino-plus',
    name: 'Breville Bambino Plus',
    shortName: 'Bambino Plus',
    brand: 'Breville',
    category: 'machine',
    boilerType: 'thermoblock',
    boilerLabel: 'ThermoJet Coil',
    heatupMin: 0.05,
    heatupDisplay: '3 sec (ThermoJet)',
    portafilterMm: 54,
    burrMm: null,
    burrType: 'External grinder required',
    hasPid: true,
    pidNote: 'Fixed 200°F digital PID (not user-adjustable)',
    opvBar: 9,
    opvNote: 'Factory-calibrated 9-bar OPV',
    steamPower: 'Fast 3-second switch + Auto-MilQ temp sensor',
    steamTempF: 266,
    brewTempF: 200,
    waterTankL: 1.9,
    wattageW: 1560,
    circuitNote: '15A standard kitchen circuit (1,560W)',
    msrpTier: '$450–$550 tier',
    budgetFloorUsd: 450,
    budgetCeilingUsd: 550,
    affiliateSlug: 'breville',
    bestFor: '1–4 fast morning lattes paired with a separate 64mm grinder',
    roastSweetSpot: ['dark', 'medium'],
    maxConsecutiveMilkDrinks: 4,
    strengths: [
      '3-second ThermoJet heat-up eliminates morning waiting and standby power waste.',
      '3-way solenoid valve produces dry pucks and prevents portafilter sneeze.',
      'Auto-MilQ hands-free milk texturing hits 140°F–150°F microfoam consistently.',
    ],
    walkAwayIf: [
      'You brew dense Nordic light roasts that demand 203°F–205°F user-adjustable PID.',
      'You want a heavy brass 58mm group that resists portafilter torque without holding the chassis.',
    ],
  },
  {
    id: 'breville-barista-pro',
    name: 'Breville Barista Pro',
    shortName: 'Barista Pro',
    brand: 'Breville',
    category: 'machine',
    boilerType: 'thermoblock',
    boilerLabel: 'ThermoJet + Integrated Grinder',
    heatupMin: 0.05,
    heatupDisplay: '3 sec (ThermoJet)',
    portafilterMm: 54,
    burrMm: 40,
    burrType: 'Integrated Baratza-designed steel conical',
    hasPid: true,
    pidNote: 'User-adjustable PID (196°F–204°F in 2°F steps)',
    opvBar: 9,
    opvNote: 'Factory 9-bar OPV (2023+ revisions)',
    steamPower: 'Manual 4-hole wand, ~35 sec for 6 oz milk',
    steamTempF: 266,
    brewTempF: 200,
    waterTankL: 2.0,
    wattageW: 1680,
    circuitNote: '15A dedicated outlet recommended (1,680W)',
    msrpTier: '$800–$900 tier',
    budgetFloorUsd: 800,
    budgetCeilingUsd: 900,
    affiliateSlug: 'breville',
    bestFor: 'Single-footprint countertop buyers making 2–4 medium/dark drinks daily',
    roastSweetSpot: ['dark', 'medium'],
    maxConsecutiveMilkDrinks: 4,
    strengths: [
      'Combines 3-second ThermoJet heating with adjustable PID temperature steps.',
      'Baratza-designed conical burr set handles medium and dark blends cleanly.',
      'Zero extra counter width needed for a separate grinder power cord.',
    ],
    walkAwayIf: [
      'You plan to upgrade your grinder within 18 months—the built-in hopper becomes dead weight.',
      'You switch between decaf and single-origin beans daily (integrated chute retains 2–3g).',
    ],
  },
  {
    id: 'breville-dual-boiler',
    name: 'Breville Dual Boiler (BES920)',
    shortName: 'Breville Dual Boiler',
    brand: 'Breville',
    category: 'machine',
    boilerType: 'dual-boiler',
    boilerLabel: 'Dual Stainless PID + Heated Group',
    heatupMin: 6,
    heatupDisplay: '6–8 min',
    portafilterMm: 58,
    burrMm: null,
    burrType: 'External grinder required',
    hasPid: true,
    pidNote: 'Dual PID (±1°F) + actively heated 58mm grouphead',
    opvBar: 9,
    opvNote: '9-bar OPV + programmable pre-infusion pressure/time',
    steamPower: 'Dedicated 950mL steam boiler (simultaneous brew + steam)',
    steamTempF: 270,
    brewTempF: 200,
    waterTankL: 2.5,
    wattageW: 1700,
    circuitNote: '15A dedicated circuit (1,700W peak)',
    msrpTier: '$1,600–$1,800 tier',
    budgetFloorUsd: 1600,
    budgetCeilingUsd: 1800,
    affiliateSlug: 'breville',
    bestFor: '4–10 daily milk drinks + temperature-critical light-roast extraction',
    roastSweetSpot: ['dark', 'medium', 'light'],
    maxConsecutiveMilkDrinks: 12,
    strengths: [
      'Actively heated 58mm group delivers ±1°F stability in 6 minutes—one-third the E61 wait.',
      'Simultaneous espresso extraction and high-pressure steaming with zero boiler recovery lag.',
      'Programmable low-pressure pre-infusion unlocks high-extraction light roasts.',
    ],
    walkAwayIf: [
      'You refuse to use softened 40–75 ppm water—descale sensor O-rings require periodic maintenance.',
      'You prioritize heirloom Italian chrome aesthetics over thermal engineering.',
    ],
  },
  {
    id: 'profitec-go',
    name: 'Profitec GO',
    shortName: 'Profitec GO',
    brand: 'Profitec',
    category: 'machine',
    boilerType: 'single-boiler',
    boilerLabel: '400mL Insulated Brass Single Boiler',
    heatupMin: 7,
    heatupDisplay: '6–8 min (Fast Heat-Up)',
    portafilterMm: 58,
    burrMm: null,
    burrType: 'External grinder required',
    hasPid: true,
    pidNote: 'Front PID with brew/steam temp control + integrated shot timer',
    opvBar: 9,
    opvNote: 'Top-accessible external expansion valve (easy 6–10 bar tuning)',
    steamPower: 'Crisp 2-hole wand after ~45 sec boiler ramp to 266°F',
    steamTempF: 266,
    brewTempF: 200,
    waterTankL: 2.8,
    wattageW: 1200,
    circuitNote: '15A kitchen circuit friendly (1,200W)',
    msrpTier: '$1,000–$1,150 tier',
    budgetFloorUsd: 1000,
    budgetCeilingUsd: 1150,
    affiliateSlug: 'profitec',
    bestFor: 'Pure espresso drinkers and 1–2 latte/day households wanting German build quality',
    roastSweetSpot: ['dark', 'medium', 'light'],
    maxConsecutiveMilkDrinks: 2,
    strengths: [
      'German stainless chassis, brass 400mL boiler, and external OPV built for 10+ year service life.',
      'Fast Heat-Up mode overshoots and settles at 200°F in under 7 minutes.',
      'No built-in pre-infusion complexity—rock-solid 9-bar pressure gauge on the front panel.',
    ],
    walkAwayIf: [
      'You host weekend brunch and pull 4+ back-to-back lattes (single-boiler purge/refill cycles slow you down).',
      'You want dedicated hot-water dispensing for Americanos without running the group.',
    ],
  },
  {
    id: 'lelit-mara-x',
    name: 'Lelit Mara X (HX)',
    shortName: 'Lelit Mara X',
    brand: 'Lelit',
    category: 'machine',
    boilerType: 'hx',
    boilerLabel: '1.8L Stainless Heat Exchanger (E61)',
    heatupMin: 20,
    heatupDisplay: '18–22 min (E61 thermosyphon)',
    portafilterMm: 58,
    burrMm: null,
    burrType: 'External grinder required',
    hasPid: true,
    pidNote: 'Dual-probe Brew-Priority PID (3 preset temp bands)',
    opvBar: 9,
    opvNote: '9-bar OPV + mechanical E61 soft pre-infusion chamber',
    steamPower: 'Strong continuous E61 steam boost automatically triggered post-shot',
    steamTempF: 264,
    brewTempF: 200,
    waterTankL: 2.5,
    wattageW: 1400,
    circuitNote: '15A standard kitchen circuit (1,400W)',
    msrpTier: '$1,650–$1,800 tier',
    budgetFloorUsd: 1650,
    budgetCeilingUsd: 1800,
    affiliateSlug: 'lelit',
    bestFor: 'Compact 22cm-wide E61 milk-drink baristas making 3–6 lattes daily',
    roastSweetSpot: ['dark', 'medium'],
    maxConsecutiveMilkDrinks: 8,
    strengths: [
      'Slim 22cm width fits tight apartment counters while delivering full 58mm E61 steam authority.',
      'Brew-Priority PID eliminates the cooling-flush guesswork that plagues traditional HX machines.',
      'Silent vibration pump mount runs noticeably quieter than typical boxy single boilers.',
    ],
    walkAwayIf: [
      'You need a drink within 5 minutes of waking up without using a smart plug timer.',
      'You want exact 1°F brew-temperature control for delicate washed Ethiopian light roasts.',
    ],
  },
  {
    id: 'lelit-bianca-v3',
    name: 'Lelit Bianca V3',
    shortName: 'Lelit Bianca V3',
    brand: 'Lelit',
    category: 'machine',
    boilerType: 'dual-boiler',
    boilerLabel: 'Dual Stainless Boilers (0.8L + 1.5L) + Flow Paddle',
    heatupMin: 18,
    heatupDisplay: '16–20 min (E61 Dual Boiler)',
    portafilterMm: 58,
    burrMm: null,
    burrType: 'External grinder required',
    hasPid: true,
    pidNote: 'LCC dual PID + low-flow programmable pre-infusion + manual paddle',
    opvBar: 9,
    opvNote: 'Rotary pump 9-bar + live 0–11 bar manual flow-control paddle',
    steamPower: 'Commercial-grade 1.5L steam boiler (2.0 bar dry microfoam)',
    steamTempF: 271,
    brewTempF: 201,
    waterTankL: 2.5,
    wattageW: 1400,
    circuitNote: '15A kitchen circuit (1,400W alternating elements)',
    msrpTier: '$2,900–$3,200 tier',
    budgetFloorUsd: 2900,
    budgetCeilingUsd: 3200,
    affiliateSlug: 'lelit',
    bestFor: 'Enthusiasts profiling light single-origins and hosting 6–12 milk drinks',
    roastSweetSpot: ['dark', 'medium', 'light'],
    maxConsecutiveMilkDrinks: 12,
    strengths: [
      'Real-time walnut flow-control paddle lets you bloom light roasts at 2 bar and taper decline.',
      'Whisper-quiet commercial rotary pump with direct plumb-in kit or 3-side movable water tank.',
      'Includes walnut accents, bottomless 58mm portafilter, and IMS precision baskets in the box.',
    ],
    walkAwayIf: [
      'Your total machine + grinder budget is under $3,300—never pair a Bianca with a sub-$350 grinder.',
      'You want push-button morning automation rather than manual flow-paddle craft.',
    ],
  },
  {
    id: 'gaggia-classic-e24',
    name: 'Gaggia Classic E24',
    shortName: 'Gaggia Classic E24',
    brand: 'Gaggia',
    category: 'machine',
    boilerType: 'single-boiler',
    boilerLabel: 'Lead-Free Brass Single Boiler (25% Larger)',
    heatupMin: 8,
    heatupDisplay: '8–10 min',
    portafilterMm: 58,
    burrMm: null,
    burrType: 'External grinder required',
    hasPid: false,
    pidNote: 'Mechanical thermostat (requires temp-surfing or aftermarket PID)',
    opvBar: 9,
    opvNote: '9-bar OPV factory spring on US E24 model',
    steamPower: 'Commercial 2-hole wand; improved thermal mass from brass boiler',
    steamTempF: 262,
    brewTempF: 199,
    waterTankL: 2.1,
    wattageW: 1200,
    circuitNote: '15A standard kitchen circuit (1,200W)',
    msrpTier: '$450–$550 tier',
    budgetFloorUsd: 450,
    budgetCeilingUsd: 550,
    affiliateSlug: 'gaggia',
    bestFor: 'Hands-on hobbyists wanting a repairable 58mm commercial group under $550',
    roastSweetSpot: ['dark', 'medium'],
    maxConsecutiveMilkDrinks: 2,
    strengths: [
      'New lead-free brass boiler replaces aluminum—zero boiler flaking and 25% more thermal mass.',
      'Standard 58mm commercial portafilter fits every precision IMS/VST basket and tamper.',
      'Simple mechanical internals can be serviced with basic hex keys for decades.',
    ],
    walkAwayIf: [
      'You want consistent 200°F shots out of the box without temp-surfing or installing a PID kit.',
      'You make 3+ consecutive lattes every morning before work.',
    ],
  },
  {
    id: 'ninja-luxe-cafe',
    name: 'Ninja Luxe Café Premier',
    shortName: 'Ninja Luxe Café',
    brand: 'Ninja',
    category: 'machine',
    boilerType: 'thermoblock',
    boilerLabel: 'Fast Thermoblock + Weight-Based Grinder',
    heatupMin: 0.5,
    heatupDisplay: '30 sec (Thermoblock)',
    portafilterMm: 53,
    burrMm: 40,
    burrType: 'Integrated conical burr + built-in weight scale',
    hasPid: true,
    pidNote: '3 preset brew temp profiles + Barista Assist grind-size guidance',
    opvBar: 9,
    opvNote: '9-bar espresso + low-pressure cold-brew & drip modes',
    steamPower: 'Dual Froth System (steam + whisk) for dairy and oat milk',
    steamTempF: 260,
    brewTempF: 199,
    waterTankL: 2.0,
    wattageW: 1650,
    circuitNote: '15A dedicated outlet recommended (1,650W)',
    msrpTier: '$500–$600 tier',
    budgetFloorUsd: 500,
    budgetCeilingUsd: 600,
    affiliateSlug: 'scale',
    bestFor: 'Mixed-household kitchens wanting guided espresso, iced coffee, and drip in one unit',
    roastSweetSpot: ['dark', 'medium'],
    maxConsecutiveMilkDrinks: 4,
    strengths: [
      'Built-in weight-based dosing removes the #1 beginner error (inconsistent timed grinds).',
      'Guided Barista Assist suggests grind adjustments after every shot.',
      'Dual Froth System textures cold foam and hot oat milk with zero wand technique.',
    ],
    walkAwayIf: [
      'You want third-party 58mm bottomless portafilters, precision baskets, or light-roast clarity.',
      'You expect to learn true latte art microfoam—the whisk-assisted wand prioritizes ease over pour art.',
    ],
  },
  {
    id: 'df64-gen-2',
    name: 'Turin DF64 Gen 2 (64mm Flat Burr)',
    shortName: 'DF64 Gen 2',
    brand: 'Turin',
    category: 'grinder',
    boilerType: 'grinder',
    boilerLabel: '64mm DLC Flat Burr · Single Dose',
    heatupMin: 0,
    heatupDisplay: 'Instant (Single Dose)',
    portafilterMm: null,
    burrMm: 64,
    burrType: '64mm DLC flat burr (SSP upgradeable)',
    hasPid: false,
    pidNote: 'Stepless dial with anti-popcorn disc & plasma ionizer',
    opvBar: null,
    opvNote: '0.1–0.2g retention with bellows',
    steamPower: 'N/A (Grinder)',
    steamTempF: null,
    brewTempF: null,
    waterTankL: null,
    wattageW: 250,
    circuitNote: '250W AC motor (shares 15A circuit easily)',
    msrpTier: '$380–$450 tier',
    budgetFloorUsd: 380,
    budgetCeilingUsd: 450,
    affiliateSlug: 'df64',
    bestFor: 'Light-to-dark single-dosing with unimodal clarity and future SSP burr upgrades',
    roastSweetSpot: ['dark', 'medium', 'light'],
    maxConsecutiveMilkDrinks: 12,
    strengths: [
      '64mm flat burrs deliver bright, sweet flavor separation on light and medium single-origins.',
      'Built-in plasma ionizer cuts static chaff mess without requiring heavy RDT water sprays.',
      'Standard 64mm carrier accepts SSP High Uniformity or Cast Lab Sweet burrs later.',
    ],
    walkAwayIf: [
      'You grind at 6:00 AM next to sleeping family and need sub-75dB whisper operation.',
      'You exclusively drink dark-roast chocolatey lattes and prefer zero-bellows workflow.',
    ],
  },
  {
    id: 'niche-zero',
    name: 'Niche Zero (63mm Conical)',
    shortName: 'Niche Zero',
    brand: 'Niche',
    category: 'grinder',
    boilerType: 'grinder',
    boilerLabel: '63mm Mazzer Kony Conical · Single Dose',
    heatupMin: 0,
    heatupDisplay: 'Instant (Single Dose)',
    portafilterMm: null,
    burrMm: 63,
    burrType: '63mm Mazzer Kony hardened steel conical',
    hasPid: false,
    pidNote: 'Stepless collar, 330 RPM low-speed motor',
    opvBar: null,
    opvNote: '<0.2g retention without bellows',
    steamPower: 'N/A (Grinder)',
    steamTempF: null,
    brewTempF: null,
    waterTankL: null,
    wattageW: 140,
    circuitNote: '140W low-RPM motor (72 dB quiet)',
    msrpTier: '$650–$750 tier',
    budgetFloorUsd: 650,
    budgetCeilingUsd: 750,
    affiliateSlug: 'scale',
    bestFor: 'Syrupy, chocolate-forward medium/dark espresso and quiet morning workflows',
    roastSweetSpot: ['dark', 'medium'],
    maxConsecutiveMilkDrinks: 12,
    strengths: [
      '330 RPM motor produces a calm 72dB hum—the quietest workflow in its class.',
      'Wide sweet spot forgives minor dose or puck-prep errors on medium and dark roasts.',
      'No bellows slapping needed; consistent 0.1–0.2g retention straight into the 58mm dosing cup.',
    ],
    walkAwayIf: [
      'You mainly brew dense light-roast filter/espresso and want crisp fruit acidity over syrupy body.',
      'You want flat-burr upgradeability or a sub-$450 price tag.',
    ],
  },
];

export const GEAR_BY_ID: Record<string, EspressoGear> = Object.fromEntries(
  ESPRESSO_GEAR.map((g) => [g.id, g])
);

export interface SizerInput {
  drinksPerDay: number;
  milkSharePct: number;
  heatupTolerance: HeatupTolerance;
  budgetUsd: number;
  roastProfile: RoastProfile;
}

export interface SizerResult {
  boilerArch: Exclude<BoilerArchitecture, 'grinder'>;
  boilerTitle: string;
  machine: EspressoGear;
  runnerUp: EspressoGear;
  grinder: EspressoGear;
  burrMm: 54 | 64 | 83;
  burrLabel: string;
  brewTempF: number;
  steamTempF: number;
  needsFlowControl: boolean;
  lightRoastWarning: string | null;
  fiveYearBeansUsd: number;
  fiveYearFiltersUsd: number;
  fiveYearEquipmentMidUsd: number;
  fiveYearTotalUsd: number;
  fiveYearCafeEquivalentUsd: number;
  fiveYearSavingsUsd: number;
  costPerDrinkUsd: number;
  dailyMilkDrinks: number;
  circuitLoadW: number;
  circuitNote: string;
  verdictHeadline: string;
  verdictSummary: string;
  walkAwayWarning: string;
}

export function sizeEspressoSetup(raw: Partial<SizerInput>): SizerResult {
  const drinksPerDay = Math.max(1, Math.min(12, Math.round(Number(raw.drinksPerDay ?? 3))));
  const milkSharePct = Math.max(0, Math.min(100, Math.round(Number(raw.milkSharePct ?? 60))));
  const heatupTolerance: HeatupTolerance =
    raw.heatupTolerance === 'fast' || raw.heatupTolerance === 'medium' || raw.heatupTolerance === 'patient'
      ? raw.heatupTolerance
      : 'fast';
  const budgetUsd = Math.max(500, Math.min(4000, Math.round(Number(raw.budgetUsd ?? 1200))));
  const roastProfile: RoastProfile =
    raw.roastProfile === 'dark' || raw.roastProfile === 'medium' || raw.roastProfile === 'light'
      ? raw.roastProfile
      : 'medium';

  const dailyMilkDrinks = Math.round((drinksPerDay * milkSharePct) / 100);
  const needsHighSteamThroughput = dailyMilkDrinks >= 3 || (drinksPerDay >= 5 && milkSharePct >= 40);
  const needsFlowControl = roastProfile === 'light' && budgetUsd >= 2200;

  let machine: EspressoGear;
  let runnerUp: EspressoGear;
  let boilerArch: Exclude<BoilerArchitecture, 'grinder'>;
  let boilerTitle: string;

  if (heatupTolerance === 'fast' && budgetUsd < 1800) {
    boilerArch = 'thermoblock';
    boilerTitle = 'Instant ThermoJet / Thermoblock (<3 min)';
    if (budgetUsd <= 750 && roastProfile !== 'light') {
      machine = GEAR_BY_ID['ninja-luxe-cafe'];
      runnerUp = GEAR_BY_ID['breville-bambino-plus'];
    } else if (budgetUsd < 1050) {
      machine = GEAR_BY_ID['breville-bambino-plus'];
      runnerUp = GEAR_BY_ID['breville-barista-pro'];
    } else {
      machine = GEAR_BY_ID['breville-bambino-plus'];
      runnerUp = GEAR_BY_ID['breville-dual-boiler'];
    }
  } else if (budgetUsd >= 3200 && heatupTolerance === 'patient') {
    boilerArch = 'dual-boiler';
    boilerTitle = 'E61 Dual Boiler PID + Flow Control';
    machine = GEAR_BY_ID['lelit-bianca-v3'];
    runnerUp = GEAR_BY_ID['breville-dual-boiler'];
  } else if (budgetUsd >= 1950 && (needsHighSteamThroughput || roastProfile === 'light' || heatupTolerance === 'medium')) {
    boilerArch = 'dual-boiler';
    boilerTitle = 'Dual Boiler PID (Simultaneous Brew + Steam)';
    if (heatupTolerance === 'patient' && budgetUsd >= 3100) {
      machine = GEAR_BY_ID['lelit-bianca-v3'];
      runnerUp = GEAR_BY_ID['breville-dual-boiler'];
    } else {
      machine = GEAR_BY_ID['breville-dual-boiler'];
      runnerUp = GEAR_BY_ID['lelit-mara-x'];
    }
  } else if (budgetUsd >= 1900 && heatupTolerance === 'patient' && milkSharePct >= 50) {
    boilerArch = 'hx';
    boilerTitle = 'E61 Heat Exchanger (Brew-Priority PID)';
    machine = GEAR_BY_ID['lelit-mara-x'];
    runnerUp = GEAR_BY_ID['breville-dual-boiler'];
  } else if (budgetUsd >= 1350 && !needsHighSteamThroughput) {
    boilerArch = 'single-boiler';
    boilerTitle = 'PID Brass Single Boiler (58mm)';
    machine = GEAR_BY_ID['profitec-go'];
    runnerUp = GEAR_BY_ID['breville-dual-boiler'];
  } else if (budgetUsd >= 900 && heatupTolerance !== 'fast' && dailyMilkDrinks <= 2) {
    boilerArch = 'single-boiler';
    boilerTitle = 'Lead-Free Brass Single Boiler (58mm)';
    machine = budgetUsd >= 1300 ? GEAR_BY_ID['profitec-go'] : GEAR_BY_ID['gaggia-classic-e24'];
    runnerUp = GEAR_BY_ID['breville-bambino-plus'];
  } else {
    boilerArch = 'thermoblock';
    boilerTitle = 'Instant ThermoJet / Thermoblock (<3 min)';
    machine = GEAR_BY_ID['breville-bambino-plus'];
    runnerUp = GEAR_BY_ID['gaggia-classic-e24'];
  }

  // Grinder recommendation
  const grinder: EspressoGear =
    roastProfile === 'light'
      ? GEAR_BY_ID['df64-gen-2']
      : roastProfile === 'dark' && budgetUsd >= 1800
        ? GEAR_BY_ID['niche-zero']
        : GEAR_BY_ID['df64-gen-2'];

  const burrMm: 54 | 64 | 83 =
    roastProfile === 'light' && budgetUsd >= 3200
      ? 83
      : machine.burrMm === 40 && budgetUsd < 950
        ? 54
        : 64;

  const burrLabel =
    burrMm === 83
      ? '64mm–83mm High-Clarity Flat Burr'
      : burrMm === 64
        ? '64mm Flat / 63mm Conical Separate Grinder'
        : '54mm-Class Entry / Integrated Conical';

  const brewTempF = roastProfile === 'light' ? 203 : roastProfile === 'dark' ? 196 : 200;
  const steamTempF = boilerArch === 'dual-boiler' ? 270 : boilerArch === 'hx' ? 264 : 265;

  const lightRoastWarning =
    roastProfile === 'light'
      ? 'Light single-origin beans are dense and under-extract at fixed 200°F. Prioritize a 64mm+ flat-burr grinder (DF64 Gen 2) and adjustable 202°F–205°F PID or manual flow control.'
      : null;

  // 5-Year TCO Math (18g dose per drink, $20/lb = $0.044/g specialty beans + $45/yr NSF water filter/descaler)
  const totalDrinks5Yr = drinksPerDay * 365 * 5;
  const fiveYearBeansUsd = Math.round(totalDrinks5Yr * 18 * 0.044);
  const fiveYearFiltersUsd = 225; // $45/yr x 5 years
  const equipmentMid =
    machine.burrMm !== null
      ? Math.round((machine.budgetFloorUsd + machine.budgetCeilingUsd) / 2)
      : Math.round(
          (machine.budgetFloorUsd + machine.budgetCeilingUsd) / 2 +
            (grinder.budgetFloorUsd + grinder.budgetCeilingUsd) / 2
        );
  const fiveYearTotalUsd = fiveYearBeansUsd + fiveYearFiltersUsd + equipmentMid;
  const cafeDrinkAvg = milkSharePct >= 50 ? 6.25 : 4.25;
  const fiveYearCafeEquivalentUsd = Math.round(totalDrinks5Yr * cafeDrinkAvg);
  const fiveYearSavingsUsd = Math.max(0, fiveYearCafeEquivalentUsd - fiveYearTotalUsd);
  const costPerDrinkUsd = Number((fiveYearTotalUsd / totalDrinks5Yr).toFixed(2));

  const circuitLoadW = machine.wattageW + (machine.burrMm === null ? grinder.wattageW : 0);
  const circuitNote =
    circuitLoadW > 1750
      ? `${circuitLoadW}W combined peak — do not run a toaster/kettle on the same 15A (1,800W) breaker; a 20A kitchen GFI is ideal.`
      : `${circuitLoadW}W combined peak — safe on a standard UL 1082 15A (1,800W) kitchen circuit.`;

  const verdictHeadline = `${machine.shortName} + ${machine.burrMm ? 'Built-In Burr' : grinder.shortName}`;
  const verdictSummary = `For ${drinksPerDay} drinks/day (${milkSharePct}% milk, ${roastProfile} roast) on a $${budgetUsd.toLocaleString()} budget, a ${boilerTitle} architecture avoids ${
    boilerArch === 'dual-boiler'
      ? 'single-boiler steam recovery bottlenecks'
      : boilerArch === 'thermoblock'
        ? '18-minute morning warm-up delays'
        : boilerArch === 'hx'
          ? 'temperature-surfing guesswork on compact E61 counters'
          : 'overpaying for a steam boiler you barely touch'
  }.`;

  const walkAwayWarning =
    machine.walkAwayIf[0] ||
    'Walk away if you will not use 40–75 ppm softened water—scale voids boiler warranties within 18 months.';

  return {
    boilerArch,
    boilerTitle,
    machine,
    runnerUp,
    grinder,
    burrMm,
    burrLabel,
    brewTempF,
    steamTempF,
    needsFlowControl,
    lightRoastWarning,
    fiveYearBeansUsd,
    fiveYearFiltersUsd,
    fiveYearEquipmentMidUsd: equipmentMid,
    fiveYearTotalUsd,
    fiveYearCafeEquivalentUsd,
    fiveYearSavingsUsd,
    costPerDrinkUsd,
    dailyMilkDrinks,
    circuitLoadW,
    circuitNote,
    verdictHeadline,
    verdictSummary,
    walkAwayWarning,
  };
}

export interface ComparisonItem {
  slug: string;
  title: string; // <= 57 chars final
  description: string; // <= 155 chars
  aId: string;
  bId: string;
  winnerId: string;
  winnerReason: string;
  quickVerdict: string;
  deepLinkQuery: string;
  extractionMath: string;
  workflowAnalysis: string;
  whoShouldBuyA: string[];
  whoShouldBuyB: string[];
  walkAwayBoth: string;
  faqs: { q: string; a: string }[];
}

export const COMPARISONS: ComparisonItem[] = [
  {
    slug: 'breville-bambino-plus-vs-gaggia-classic-e24',
    title: 'Breville Bambino Plus vs Gaggia Classic E24 (2026)',
    description: '3-second ThermoJet PID vs lead-free brass 58mm single boiler. Compare heat-up, milk workflow, 9-bar OPV, and 5-year home espresso cost.',
    aId: 'breville-bambino-plus',
    bId: 'gaggia-classic-e24',
    winnerId: 'breville-bambino-plus',
    winnerReason: 'Wins for 80% of daily milk drinkers due to 3-second ThermoJet heating, factory PID, and hands-free Auto-MilQ texturing.',
    quickVerdict: 'Buy the Breville Bambino Plus if you want consistent 200°F lattes in under 3 minutes before work. Buy the Gaggia Classic E24 only if you want a repairable 58mm brass chassis and plan to temp-surf or add a PID.',
    deepLinkQuery: '?drinks=3&milk=70&heatup=fast&budget=1000&roast=medium',
    extractionMath: 'Both machines run a 9-bar OPV on 2026 US spec, targeting SCA 18–22% extraction yield at 1:2 ratio (18g in, 36g out in 27–32 seconds). The Bambino Plus holds a tighter 200°F ±2°F band via its digital PID, whereas the Gaggia Classic E24 mechanical thermostat swings roughly 12°F across its deadband unless you temp-surf.',
    workflowAnalysis: 'Heat-up is the starkest divide: 3 seconds on the Bambino Plus versus 8–10 minutes on the Gaggia E24 brass boiler. Switching from espresso to steam takes 3 seconds on the Breville and ~45 seconds on the Gaggia, plus a manual boiler refill purge before your second shot.',
    whoShouldBuyA: [
      'Morning commuters who refuse to wait 10 minutes for a boiler to warm up.',
      'Latte and flat-white drinkers who value repeatable Auto-MilQ microfoam.',
      'Buyers pairing a $400 DF64 Gen 2 grinder to stay under a $950 total budget.',
    ],
    whoShouldBuyB: [
      'Tinkerers who want 58mm commercial IMS/VST baskets and a 15-year repairable brass boiler.',
      'Pure espresso drinkers pulling 1–2 medium-dark shots per day with zero rush.',
      'Hobbyists planning a Gaggiuino or aftermarket PID controller mod.',
    ],
    walkAwayBoth: 'Walk away from both if you brew dense Nordic light roasts daily—neither ships with user-adjustable 204°F PID out of the box. Step up to the Profitec GO instead.',
    faqs: [
      { q: 'Does the Gaggia Classic E24 still have boiler flaking issues?', a: 'No. The 2024–2026 E24 replaced the coated aluminum boiler with a lead-free brass boiler that holds 25% more thermal mass and eliminates coating flakes.' },
      { q: 'Is the 54mm Bambino Plus portafilter worse than 58mm?', a: 'Not for medium or dark roasts. A deeper 54mm puck actually offers slightly higher extraction forgiveness, though 58mm gives you far more aftermarket basket options.' },
    ],
  },
  {
    slug: 'profitec-go-vs-breville-dual-boiler',
    title: 'Profitec GO vs Breville Dual Boiler (BES920)',
    description: 'German 58mm single boiler PID vs actively heated 58mm Dual Boiler. Compare milk speed, light-roast pre-infusion, and 10-year serviceability.',
    aId: 'profitec-go',
    bId: 'breville-dual-boiler',
    winnerId: 'breville-dual-boiler',
    winnerReason: 'Wins for milk-drink households and light-roast dial-in thanks to simultaneous steam, active group heating, and programmable pre-infusion.',
    quickVerdict: 'Pick the Breville Dual Boiler if you make 3+ milk drinks daily or pull light roasts. Pick the Profitec GO if you drink mostly straight espresso, make 1–2 lattes max, and want heirloom German brass durability under $1,150.',
    deepLinkQuery: '?drinks=4&milk=70&heatup=medium&budget=2200&roast=light',
    extractionMath: 'Both use 58mm commercial baskets and front PID readouts, both heat in 6–7 minutes, and both hit 9 bar cleanly. The BES920 adds programmable low-pressure pre-infusion (e.g., 55% pump power for 8 seconds), boosting extraction yield by 1.2–1.8% on high-density light roasts.',
    workflowAnalysis: 'On straight espresso, both machines feel nearly identical. Once you steam milk for two people, the BES920 pulls a shot and steams 8 oz of milk at the exact same time; the Profitec GO requires a 45-second ramp to 266°F, two brief purges, and a cooldown flush before the next shot.',
    whoShouldBuyA: [
      'Pure espresso or Americano drinkers who rarely steam more than one pitcher.',
      'Buyers prioritizing simple German brass-and-steel longevity over electronics.',
      'Shoppers keeping machine spend near $1,050 so $450–$650 goes into a great grinder.',
    ],
    whoShouldBuyB: [
      'Couples or families making 3–8 lattes or cappuccinos back to back.',
      'Light-roast fans who want programmable pre-infusion without paying $3,000 for an E61.',
      'Baristas who want 6-minute morning readiness plus commercial 58mm thermal stability.',
    ],
    walkAwayBoth: 'Walk away from both if you have only 30 seconds in the morning (get a Bambino Plus) or if you demand a rotary pump and direct water-line plumbing (get a Lelit Bianca V3).',
    faqs: [
      { q: 'Which machine lasts longer with hard tap water?', a: 'The Profitec GO brass single boiler is simpler to descale and rebuild, but both machines require 40–75 ppm softened water per SCA guidelines to prevent scale.' },
      { q: 'Can the Profitec GO do pre-infusion?', a: 'Not natively—it uses a standard vibration pump without programmable low-pressure pre-infusion.' },
    ],
  },
  {
    slug: 'lelit-mara-x-vs-lelit-bianca-v3',
    title: 'Lelit Mara X vs Lelit Bianca V3: Worth $1,300?',
    description: 'Compare Lelit Mara X (HX) and Bianca V3 (Dual Boiler + Flow Paddle): E61 width, rotary pump noise, light-roast profiling, and steam power.',
    aId: 'lelit-mara-x',
    bId: 'lelit-bianca-v3',
    winnerId: 'lelit-bianca-v3',
    winnerReason: 'Wins for light-roast craft, silent rotary pumping, exact dual-PID control, and high-volume milk hosting.',
    quickVerdict: 'Buy the Lelit Mara X if your counter is tight (22cm wide) and you drink medium/dark milk drinks on a ~$1,700 budget. Upgrade to the Lelit Bianca V3 if you brew light roasts, want manual flow profiling, or want a silent rotary pump.',
    deepLinkQuery: '?drinks=6&milk=75&heatup=patient&budget=3200&roast=light',
    extractionMath: 'The Mara X uses a clever dual-probe Brew-Priority HX PID with three preset temperature bands (~194°F, 200°F, 204°F). The Bianca V3 isolates brew (0.8L) and steam (1.5L) boilers with 1°F precision plus a walnut needle-valve paddle that controls flow from 0 to 11 bar live.',
    workflowAnalysis: 'Both E61 groups need 18–20 minutes on a smart plug to reach thermal equilibrium. The Bianca V3 rotary pump is dramatically quieter than the Mara X vibration pump and supports direct plumb-in.',
    whoShouldBuyA: [
      'Apartment coffee bars with under 25cm of machine width.',
      'Medium-roast latte drinkers who want E61 aesthetics without spending $3,000.',
      'Buyers who prefer set-and-forget Brew-Priority mode over manual paddle profiling.',
    ],
    whoShouldBuyB: [
      'Single-origin light-roast enthusiasts who bloom and decline pressure manually.',
      'Noise-sensitive morning kitchens that benefit from a whisper-quiet rotary pump.',
      'Hosts pulling 6–12 consecutive milk drinks with zero temperature drift.',
    ],
    walkAwayBoth: 'Walk away from both E61 machines if you refuse to use a smart plug and hate waiting 18–20 minutes for morning warm-up—the Breville Dual Boiler heats in 6 minutes.',
    faqs: [
      { q: 'Can you add flow control to the Lelit Mara X?', a: 'Yes, an aftermarket E61 flow-control kit fits the Mara X, though you still keep the vibration pump and 3-step HX temperature bands.' },
      { q: 'Does the Bianca V3 need a 20A kitchen circuit?', a: 'No. Lelit alternates the brew and steam heating elements at 1,400W peak so it runs safely on a standard 15A US kitchen circuit.' },
    ],
  },
  {
    slug: 'df64-gen-2-vs-niche-zero',
    title: 'DF64 Gen 2 vs Niche Zero: 64mm Flat vs Conical',
    description: 'Turin DF64 Gen 2 (64mm flat burr) vs Niche Zero (63mm conical): flavor clarity, syrupy body, noise dB, static retention, and roast match.',
    aId: 'df64-gen-2',
    bId: 'niche-zero',
    winnerId: 'df64-gen-2',
    winnerReason: 'Wins on value ($250+ less), light-to-medium clarity, plasma anti-static ionizer, and open 64mm SSP burr upgrade ecosystem.',
    quickVerdict: 'Buy the Turin DF64 Gen 2 for light/medium roasts, crisp flavor clarity, and $250+ savings. Buy the Niche Zero if you drink syrupy medium/dark lattes and prioritize 72dB quiet, bellows-free morning workflow.',
    deepLinkQuery: '?drinks=3&milk=40&heatup=medium&budget=1600&roast=light',
    extractionMath: 'Flat 64mm burrs create a tighter, unimodal particle distribution that pushes SCA extraction yields to 21–22% without bitter astringency—essential for washed light roasts. The Niche 63mm Mazzer Kony conical burr produces a bimodal curve with extra fines for thick, syrupy crema and forgiving dial-in.',
    workflowAnalysis: 'The Niche Zero wins on acoustics (72dB low-RPM hum) and needs no bellows. The DF64 Gen 2 runs louder at higher RPM and uses a quick silicone bellows tap, but its plasma ionizer keeps grounds clean and static-free.',
    whoShouldBuyA: [
      'Light- and medium-roast drinkers chasing fruit sweetness and crisp clarity.',
      'Value-conscious baristas pairing a $400 grinder with a $1,000 machine.',
      'Upgraders who want to swap in SSP High Uniformity or Cast burrs later.',
    ],
    whoShouldBuyB: [
      'Classic Italian dark- and medium-roast latte drinkers who love thick chocolate body.',
      'Early risers grinding near bedrooms who value a quiet 330 RPM motor.',
      'Baristas who dislike slapping rubber bellows at the end of every dose.',
    ],
    walkAwayBoth: 'Walk away from single-dose grinders entirely if you pull 8+ shots daily from one house blend and want a timed hopper grinder instead.',
    faqs: [
      { q: 'Does the DF64 Gen 2 still clog or clump like Gen 1?', a: 'No. Gen 2 added a plasma ionizer and revised declumper that keeps retention near 0.1–0.2g with minimal static.' },
      { q: 'Is the Niche Zero bad for light roasts?', a: 'It pulls drinkable light-roast espresso at 1:2.5 ratios, but the extra conical fines mute delicate floral notes compared to 64mm flat burrs.' },
    ],
  },
  {
    slug: 'breville-barista-pro-vs-ninja-luxe-cafe',
    title: 'Breville Barista Pro vs Ninja Luxe Café Premier',
    description: 'All-in-one home espresso showdown: 3-second ThermoJet + manual wand vs weight-based Barista Assist dosing and dual-froth automation.',
    aId: 'breville-barista-pro',
    bId: 'ninja-luxe-cafe',
    winnerId: 'breville-barista-pro',
    winnerReason: 'Wins for real latte-art microfoam, Baratza burr precision, and manual shot control.',
    quickVerdict: 'Buy the Breville Barista Pro if you want true café microfoam, faster 3-second heating, and Baratza-designed burrs. Buy the Ninja Luxe Café Premier if your household wants foolproof weight-based dosing, iced coffee, and drip modes in one box.',
    deepLinkQuery: '?drinks=3&milk=80&heatup=fast&budget=900&roast=medium',
    extractionMath: 'The Barista Pro offers 5-step digital PID (196°F–204°F) and manual volumetric/pre-infusion control on a 54mm basket. The Ninja Luxe Café counters with a built-in scale that weighs each dose automatically—cutting beginner channel errors—at the expense of a narrower 53mm proprietary basket.',
    workflowAnalysis: 'Ninja simplifies milk with a hands-free Dual Froth whisk-and-steam pitcher (great for cold foam and oat milk). Breville gives you a 4-hole manual steam wand that takes two weeks to master but pours silky tulip latte art.',
    whoShouldBuyA: [
      'Aspiring home baristas who want to pour real latte art microfoam.',
      'Drinkers who pull hot espresso and flat whites exclusively.',
      'Buyers who want 3-second heat-up and adjustable 2°F PID steps.',
    ],
    whoShouldBuyB: [
      'Multi-drinker households splitting between iced lattes, drip coffee, and espresso.',
      'Beginners who refuse to buy a separate 0.1g espresso scale.',
      'Budget buyers targeting the $500–$600 tier with zero extra accessories.',
    ],
    walkAwayBoth: 'Walk away from all-in-one machines if you expect to explore light single-origin roasts—a Bambino Plus plus a separate DF64 Gen 2 outperforms both for roughly the same cost as a Barista Pro.',
    faqs: [
      { q: 'Does the Ninja Luxe Café make real 9-bar espresso?', a: 'Yes, it brews genuine 9-bar espresso with an unpressurized basket, plus low-pressure cold-brew and filter modes.' },
      { q: 'Can you upgrade the grinder on the Barista Pro?', a: 'You can place a separate grinder next to it, but you cannot remove the built-in hopper from the chassis.' },
    ],
  },
  {
    slug: 'breville-bambino-plus-vs-breville-barista-pro',
    title: 'Bambino Plus vs Barista Pro: Separate Grinder?',
    description: 'Should you buy a Breville Bambino Plus + separate 64mm grinder or the all-in-one Barista Pro? Compare footprint, Auto-MilQ, and cup quality.',
    aId: 'breville-bambino-plus',
    bId: 'breville-barista-pro',
    winnerId: 'breville-bambino-plus',
    winnerReason: 'Wins on cup quality and long-term upgrade path when paired with a separate 64mm flat-burr grinder.',
    quickVerdict: 'Buy the Bambino Plus + DF64 Gen 2 for dramatically cleaner espresso and Auto-MilQ texturing. Buy the Barista Pro only if you strictly want one power cord and user-adjustable PID temperature.',
    deepLinkQuery: '?drinks=3&milk=70&heatup=fast&budget=950&roast=medium',
    extractionMath: 'Both share the 3-second 54mm ThermoJet core and 9-bar OPV. The Barista Pro adds 2°F PID steps, but the Bambino Plus paired with a 64mm flat-burr grinder achieves 1.5%+ higher even extraction with far fewer bitter fines.',
    workflowAnalysis: 'The Bambino Plus adds Auto-MilQ hands-free steaming—a huge perk for busy mornings. The Barista Pro saves 12cm of counter width and includes a built-in grinder LCD.',
    whoShouldBuyA: [
      'Anyone willing to pair a dedicated grinder (DF64 Gen 2 or Niche Zero).',
      'Households where one partner wants push-button Auto-MilQ steaming.',
      'Buyers who plan to upgrade their machine or grinder independently later.',
    ],
    whoShouldBuyB: [
      'Minimalist counters with space for only one appliance and one outlet.',
      'Medium-roast drinkers who want built-in Baratza burrs and adjustable PID.',
      'Gift buyers looking for a complete single-box espresso station.',
    ],
    walkAwayBoth: 'Walk away from 54mm ThermoJet machines if you pull 5+ consecutive milk drinks or want a commercial 58mm heated group—step up to the Breville Dual Boiler.',
    faqs: [
      { q: 'Is the Bambino Plus cheaper than the Barista Pro?', a: 'Alone, yes by ~$350. Once you add a $400 DF64 Gen 2 grinder, total spend is roughly equal to the Barista Pro while cup quality jumps a full tier.' },
      { q: 'Does the Barista Pro have Auto-MilQ?', a: 'No. The Barista Pro uses a manual 4-hole steam wand without an automatic pitcher temperature sensor.' },
    ],
  },
  {
    slug: 'profitec-go-vs-gaggia-classic-e24',
    title: 'Profitec GO vs Gaggia Classic E24: Worth 2x Cost?',
    description: 'Two 58mm brass single boilers head to head: factory PID, external OPV, and 400mL boiler stability vs $500 DIY mod platform.',
    aId: 'profitec-go',
    bId: 'gaggia-classic-e24',
    winnerId: 'profitec-go',
    winnerReason: 'Wins out of the box with factory PID, front shot timer, external OPV, and 400mL insulated brass boiler.',
    quickVerdict: 'Buy the Profitec GO if you want ready-to-brew 58mm PID accuracy without opening a chassis. Buy the Gaggia Classic E24 if your machine budget is firmly under $550 and you enjoy DIY temp-surfing or PID modding.',
    deepLinkQuery: '?drinks=2&milk=20&heatup=medium&budget=1500&roast=medium',
    extractionMath: 'The Profitec GO packs a 400mL insulated brass boiler with a live PID display and pressure gauge. The Gaggia Classic E24 uses a smaller lead-free brass boiler with a mechanical thermostat—meaning wider intra-shot temperature swings unless modded.',
    workflowAnalysis: 'Both are 58mm single boilers best suited for 1–2 milk drinks per session. The Profitec GO Fast Heat-Up hits target brew temperature in 7 minutes and exposes the OPV adjustment screw under the cup tray.',
    whoShouldBuyA: [
      'Pure espresso drinkers who want exact 198°F–204°F PID repeatability on Day 1.',
      'Buyers who value German fit-and-finish, quiet chassis dampening, and a pressure gauge.',
      'Baristas with a $1,500+ total budget (machine + 64mm grinder).',
    ],
    whoShouldBuyB: [
      'Hands-on makers who plan to install a Gaggiuino or PID kit themselves.',
      'Budget-conscious 58mm buyers spending $500 on the machine and $400 on a DF64.',
      'Medium-dark espresso drinkers who do not mind a 15-second temp-surf routine.',
    ],
    walkAwayBoth: 'Walk away from single boilers if you make 3+ consecutive lattes every morning—choose a Dual Boiler or Heat Exchanger instead.',
    faqs: [
      { q: 'Does adding a PID to a Gaggia E24 make it equal to a Profitec GO?', a: 'It closes the brew temperature gap, though the Profitec GO still has a larger 400mL boiler, stronger steam pressure, and cleaner factory integration.' },
      { q: 'Do both fit standard 58mm accessories?', a: 'Yes—both accept 58.5mm tampers, WDT tools, and precision IMS/VST baskets.' },
    ],
  },
  {
    slug: 'breville-dual-boiler-vs-lelit-mara-x',
    title: 'Breville Dual Boiler vs Lelit Mara X (HX)',
    description: 'Same ~$1,700 price tier: 6-minute 58mm Dual Boiler PID vs 20-minute slim Italian E61 Heat Exchanger. See which wins daily milk workflow.',
    aId: 'breville-dual-boiler',
    bId: 'lelit-mara-x',
    winnerId: 'breville-dual-boiler',
    winnerReason: 'Wins on pure performance-per-dollar: true dual PID, 6-minute heat-up, active group heating, and programmable pre-infusion.',
    quickVerdict: 'Buy the Breville Dual Boiler for faster 6-minute warm-up, true 1°F PID control, and light-roast pre-infusion. Buy the Lelit Mara X for slim 22cm stainless Italian E61 build quality and easier long-term mechanical repairs.',
    deepLinkQuery: '?drinks=5&milk=75&heatup=medium&budget=2200&roast=medium',
    extractionMath: 'Even with Lelit’s Brew-Priority PID, an HX thermosyphon cannot match the ±1°F stability of the BES920’s dedicated brew boiler plus actively heated 58mm group. On light roasts, the Breville’s programmable pre-infusion is a decisive edge.',
    workflowAnalysis: 'At 6 minutes vs 20 minutes, the Breville is far more forgiving when you forget to set a smart plug. However, the Mara X is 15cm narrower on the counter and uses standard off-the-shelf E61 gaskets and valves.',
    whoShouldBuyA: [
      'Data-driven baristas dialing in light and medium single-origin beans.',
      'Households that want 6-minute morning heat-up without a smart plug.',
      'Latte drinkers who want simultaneous steam and an integrated shot timer.',
    ],
    whoShouldBuyB: [
      'Small kitchens needing a narrow 22cm footprint with full E61 steam authority.',
      'Traditionalists who want polished Italian stainless steel over a brushed appliance look.',
      'Medium/dark roast milk drinkers who prefer mechanical E61 repairability.',
    ],
    walkAwayBoth: 'Walk away if you only pull 1–2 straight espressos a day—a Profitec GO saves $650 with zero wasted steam-boiler energy.',
    faqs: [
      { q: 'Which machine steams milk faster?', a: 'Both steam 6 oz of cold milk to 145°F in roughly 16–20 seconds; the BES920 offers instant simultaneous steam while the Mara X kicks in a strong steam boost right after brew.' },
      { q: 'Is the Breville Dual Boiler hard to repair?', a: 'Basic O-ring replacements are well-documented DIY jobs, though its internal wiring is denser than an open E61 chassis.' },
    ],
  },
  {
    slug: 'profitec-go-vs-lelit-mara-x',
    title: 'Profitec GO vs Lelit Mara X: Single Boiler vs HX',
    description: '7-minute 58mm PID single boiler vs 20-minute E61 Heat Exchanger. Compare steam workflow, counter space, and $650 price gap.',
    aId: 'profitec-go',
    bId: 'lelit-mara-x',
    winnerId: 'profitec-go',
    winnerReason: 'Wins for 1–2 daily drinks and pure espresso; Mara X only pulls ahead at 3+ consecutive milk drinks.',
    quickVerdict: 'Buy the Profitec GO if you make 1–2 drinks per session and want faster 7-minute warm-up plus $650 savings. Buy the Lelit Mara X if you routinely steam 3–6 milk drinks back to back.',
    deepLinkQuery: '?drinks=3&milk=50&heatup=medium&budget=1800&roast=medium',
    extractionMath: 'The Profitec GO lets you set exact 1°F brew temperatures on its front PID, whereas the Mara X uses 3 broad temperature bands. Both use commercial 58mm portafilters and 9-bar OPVs.',
    workflowAnalysis: 'The $650 upgrade to the Mara X buys simultaneous brew-and-steam capability and E61 soft pre-infusion, at the cost of a 20-minute warm-up time.',
    whoShouldBuyA: [
      'Solo espresso or 1-latte morning routines.',
      'Buyers who want exact 1°F PID temperature steps and a 7-minute heat-up.',
      'Shoppers putting that $650 savings into a higher-tier flat-burr grinder.',
    ],
    whoShouldBuyB: [
      'Two-person latte households pulling 4+ milk drinks daily.',
      'Buyers who love classic chrome E61 lever workflow and quiet vibration pumping.',
      'Medium-roast fans happy to run a smart plug 20 minutes before wake-up.',
    ],
    walkAwayBoth: 'Walk away from both if you want instant 3-second heating—choose the Bambino Plus instead.',
    faqs: [
      { q: 'Which machine takes less counter width?', a: 'They are nearly identical—Profitec GO is 21cm wide and Lelit Mara X is 22cm wide.' },
      { q: 'Can the Profitec GO handle 4 guests on weekends?', a: 'Yes, by pulling all 4 espresso shots first, ramping to steam once, and steaming two large pitchers—about 3 minutes slower than an HX.' },
    ],
  },
  {
    slug: 'breville-dual-boiler-vs-lelit-bianca-v3',
    title: 'Breville Dual Boiler vs Lelit Bianca V3 (2026)',
    description: 'Two 58mm Dual Boilers separated by $1,300: 6-minute electronic precision vs Italian rotary-pump E61 with walnut flow-control paddle.',
    aId: 'breville-dual-boiler',
    bId: 'lelit-bianca-v3',
    winnerId: 'breville-dual-boiler',
    winnerReason: 'Wins on pure value—delivers 90% of the Bianca’s cup quality in one-third the warm-up time for $1,300 less.',
    quickVerdict: 'Buy the Breville Dual Boiler if you want peak extraction per dollar and 6-minute mornings. Buy the Lelit Bianca V3 if you want silent rotary-pump plumbing, manual walnut flow profiling, and heirloom Italian steel.',
    deepLinkQuery: '?drinks=6&milk=65&heatup=patient&budget=3500&roast=light',
    extractionMath: 'Both hold ±1°F brew stability across consecutive shots. The Bianca V3 adds real-time manual needle-valve flow profiling from 0–11 bar; the BES920 delivers programmable low-pressure pre-infusion out of the box.',
    workflowAnalysis: 'The BES920 wakes in 6 minutes; the Bianca V3 needs 18 minutes but rewards you with a whisper-quiet rotary pump, direct water-line plumbing, and a 1.5L commercial-grade steam boiler.',
    whoShouldBuyA: [
      'Pragmatic baristas who would rather spend the $1,300 difference on an endgame 64mm–83mm grinder.',
      'Busy households that want 6-minute heat-up without smart-plug scheduling.',
      'Drinkers who prefer repeatable digital pre-infusion over manual paddle work.',
    ],
    whoShouldBuyB: [
      'Craft enthusiasts who love dialing manual blooming and declining-pressure profiles.',
      'Plumbed-in home coffee bars requiring a quiet commercial rotary pump.',
      'Buyers investing in a 15-year Italian heirloom centerpiece.',
    ],
    walkAwayBoth: 'Walk away if your budget forces you to pair either dual boiler with a sub-$350 grinder—always size the grinder first.',
    faqs: [
      { q: 'Can the Breville Dual Boiler do flow profiling?', a: 'Out of the box it offers programmable low-pressure pre-infusion; enthusiasts can perform the reversible Slayer steam-valve mod for full flow control.' },
      { q: 'Is the Bianca V3 steam noticeably stronger?', a: 'Yes—its 1.5L boiler at 2.0 bar textures 8 oz of milk in 12–14 seconds with very dry microfoam.' },
    ],
  },
  {
    slug: 'breville-bambino-plus-vs-ninja-luxe-cafe',
    title: 'Breville Bambino Plus vs Ninja Luxe Café',
    description: 'Compare two $500–$600 fast-heatup espresso machines: dedicated 3-second ThermoJet + Auto-MilQ vs all-in-one grinder & drip combo.',
    aId: 'breville-bambino-plus',
    bId: 'ninja-luxe-cafe',
    winnerId: 'breville-bambino-plus',
    winnerReason: 'Wins for true espresso enthusiasts who plan to pair a dedicated grinder and pour silky microfoam.',
    quickVerdict: 'Buy the Breville Bambino Plus if you already own (or will buy) a separate espresso grinder. Buy the Ninja Luxe Café Premier if $550 is your absolute ceiling for machine + grinder + scale combined.',
    deepLinkQuery: '?drinks=2&milk=80&heatup=fast&budget=600&roast=medium',
    extractionMath: 'The Bambino Plus relies on your external grinder—meaning its ceiling scales all the way to a $700 flat-burr setup. The Ninja Luxe Café caps out at its integrated conical burr, though its built-in weight scale prevents bad 15g vs 20g dosing swings.',
    workflowAnalysis: 'Bambino Plus heats in 3 seconds and textures true café microfoam via Auto-MilQ. Ninja heats in 30 seconds and adds drip coffee and cold-brew modes for mixed households.',
    whoShouldBuyA: [
      'Espresso-focused buyers budgeting $350–$450 extra for a DF64 Gen 2 or Baratza ESP.',
      'Small apartment counters (19.5cm wide) that cannot fit a wide combo machine.',
      'Latte-art learners who want both Auto-MilQ and manual steam control.',
    ],
    whoShouldBuyB: [
      'Strict $550 total budgets that need a grinder and scale included on Day 1.',
      'Families splitting between morning drip pots, cold foam, and iced lattes.',
      'Zero-tinkering buyers who love Barista Assist grind prompts.',
    ],
    walkAwayBoth: 'Walk away if you brew dense light single-origin beans—step up to a Profitec GO or Breville Dual Boiler + 64mm flat-burr grinder.',
    faqs: [
      { q: 'Can you use pre-ground coffee in the Bambino Plus?', a: 'Yes, it ships with pressurized dual-wall baskets for pre-ground coffee, plus single-wall baskets once you add a proper grinder.' },
      { q: 'Which machine is easier to clean?', a: 'Both prompt automated descaling and backflushing, though the Bambino Plus has fewer internal coffee chutes to brush out.' },
    ],
  },
  {
    slug: 'gaggia-classic-e24-vs-breville-barista-pro',
    title: 'Gaggia Classic E24 vs Breville Barista Pro',
    description: 'Classic 58mm Italian brass boiler vs 3-second all-in-one ThermoJet with Baratza burrs. Compare repairability, workflow, and real total cost.',
    aId: 'gaggia-classic-e24',
    bId: 'breville-barista-pro',
    winnerId: 'gaggia-classic-e24',
    winnerReason: 'Wins for long-term 58mm upgradeability once paired with a $400 flat-burr grinder; Barista Pro wins on Day-1 convenience.',
    quickVerdict: 'Buy the Breville Barista Pro if you want 3-second mornings, adjustable PID, and an integrated grinder in one box. Buy the Gaggia Classic E24 + separate grinder if you value a 58mm brass boiler built to last 15 years.',
    deepLinkQuery: '?drinks=2&milk=40&heatup=medium&budget=950&roast=medium',
    extractionMath: 'Out of the box, the Barista Pro holds tighter brew temperatures via its digital PID. Once paired with a 64mm flat-burr grinder and basic temp-surfing (or a PID mod), the Gaggia E24 58mm group pulls richer, more balanced shots.',
    workflowAnalysis: 'Barista Pro goes from off to latte in 90 seconds flat. The Gaggia E24 asks for an 8–10 minute warm-up and a 45-second steam switch, rewarding patient weekend rituals.',
    whoShouldBuyA: [
      'Buyers who already own a quality espresso grinder or are buying a DF64 Gen 2.',
      'DIY-friendly owners who value brass boilers and 58mm commercial parts.',
      'Pure espresso drinkers making 1–2 shots daily.',
    ],
    whoShouldBuyB: [
      'Busy weekday households needing 3-second ThermoJet speed.',
      'Buyers who want adjustable PID without ever opening a screwdriver.',
      'Compact kitchens that want grinder and espresso machine in one chassis.',
    ],
    walkAwayBoth: 'Walk away from both if you make 4+ lattes every morning—step up to the Breville Dual Boiler or Lelit Mara X.',
    faqs: [
      { q: 'Does the Gaggia Classic E24 include a grinder?', a: 'No. Budget at least $200–$400 for an espresso-capable grinder like the DF64 Gen 2.' },
      { q: 'Which machine holds higher resale value?', a: 'Both resell well, but the Gaggia Classic E24 brass chassis retains value longer because parts stay available for decades.' },
    ],
  },
];

export interface SetupGuideItem {
  slug: string;
  title: string; // <= 57 chars
  description: string; // <= 155 chars
  badge: string;
  quickAnswer: string;
  deepLinkQuery: string;
  recommendedMachineId: string;
  recommendedGrinderId: string;
  targetBudget: string;
  scaMetrics: string[];
  sections: { heading: string; body: string }[];
  walkAwayRule: string;
  faqs: { q: string; a: string }[];
}

export const SETUPS: SetupGuideItem[] = [
  {
    slug: 'best-setup-for-4-lattes-daily',
    title: 'Best Espresso Setup for 4 Lattes a Day (2026)',
    description: 'Stop waiting on single-boiler steam recovery. See why 4+ daily milk drinks demand a Dual Boiler or HX, plus 5-year TCO vs $6.25 café lattes.',
    badge: 'High Milk Volume',
    quickAnswer: 'At 4 lattes per day (1,460 drinks/year), skip single boilers completely. Pair the Breville Dual Boiler (BES920) or Lelit Mara X with a DF64 Gen 2 or Niche Zero. You recover $2,000+ in café savings inside Year 1.',
    deepLinkQuery: '?drinks=4&milk=80&heatup=medium&budget=2200&roast=medium',
    recommendedMachineId: 'breville-dual-boiler',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$2,000–$2,400 total',
    scaMetrics: ['Brew temp: 200°F ±1°F', 'Steam boiler: 268°F–270°F', 'Daily beans: 72g (4 × 18g)', '5-yr café savings: ~$34,000+'],
    sections: [
      {
        heading: 'Why Single Boilers Break Down at 4 Lattes',
        body: 'Pulling one espresso at 200°F, ramping a single boiler to 266°F, steaming 6 oz of milk, venting steam, refilling the boiler, and waiting for stability adds 2–3 minutes per drink. Across four morning lattes, that turns a 6-minute ritual into an 18-minute chore. A Dual Boiler or Heat Exchanger lets you steam milk while the next shot pulls.',
      },
      {
        heading: '5-Year Bean, Filter & Circuit Reality',
        body: 'Four 18g drinks per day consume 26.3 kg (~58 lbs) of specialty beans annually—roughly $1,150/year at $20/lb. Add $45/year for NSF softening filters so scale never clogs your steam valve. On a 15A US kitchen circuit (1,800W max), run the Breville Dual Boiler (1,700W) without a microwave or toaster on the same breaker.',
      },
    ],
    walkAwayRule: 'Walk away from a Dual Boiler if all four lattes are spaced 3 hours apart across the day—a 3-second Breville Bambino Plus saves $1,100 and standby electricity when drinks are never back to back.',
    faqs: [
      { q: 'Can a Breville Bambino Plus handle 4 lattes back to back?', a: 'It can, because ThermoJet switches to steam in 3 seconds, though steaming 4 consecutive 8 oz pitchers takes roughly twice as long as a dedicated 950mL steam boiler.' },
      { q: 'Should I pick DF64 Gen 2 or Niche Zero for daily lattes?', a: 'Pick Niche Zero for syrupy chocolate-forward medium/dark lattes; pick DF64 Gen 2 if you also drink straight light-medium espresso.' },
    ],
  },
  {
    slug: 'fast-heatup-3-minute-morning-espresso',
    title: 'Fast Heat-Up: 3-Minute Morning Espresso Setup',
    description: 'Zero 20-minute E61 wait. Compare 3-second ThermoJet vs 6-minute fast-PID boilers for commuters who need real 9-bar espresso before work.',
    badge: 'Fast Morning Workflow',
    quickAnswer: 'If you need espresso inside 3 minutes of walking into the kitchen, buy the Breville Bambino Plus (3-second ThermoJet) paired with a Turin DF64 Gen 2. If you can spare 6–7 minutes, the Profitec GO and Breville Dual Boiler unlock full 58mm stability.',
    deepLinkQuery: '?drinks=2&milk=60&heatup=fast&budget=1000&roast=medium',
    recommendedMachineId: 'breville-bambino-plus',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$850–$1,000 total',
    scaMetrics: ['Heat-up: 3 seconds', 'Blank-shot warm-up: 10 sec', 'Target yield: 36g in 28 sec', 'Standby draw: <2W'],
    sections: [
      {
        heading: 'ThermoJet Physics vs Traditional Brass Boilers',
        body: 'Traditional E61 machines heat 4 kg of chrome-plated brass via thermosyphon—requiring 18–22 minutes before the grouphead stops robbing heat from your puck. ThermoJet printed-circuit coils flash-heat water to 200°F in 3 seconds. Pull one 10-second blank shot through the empty portafilter and cup, and your entire brew path is thermally primed.',
      },
      {
        heading: 'Smart Plugs Are a Band-Aid, Not a Fix for Unpredictable Schedules',
        body: 'Many E61 owners rely on Wi-Fi smart plugs scheduled for 6:30 AM. That works if your wake-up time never changes, but fails completely for an unplanned 2:00 PM afternoon cortado. Fast-heating ThermoJet or 6-minute active-group Dual Boilers remove scheduling friction.',
      },
    ],
    walkAwayRule: 'Walk away from fixed-200°F ThermoJet machines if you drink high-elevation washed light roasts—upgrade to the 6-minute Breville Dual Boiler or 7-minute Profitec GO for adjustable 203°F–205°F PID.',
    faqs: [
      { q: 'Is a 3-second ThermoJet machine actually hot enough?', a: 'Yes, for medium and dark roasts—always run one blank water shot to preheat the 54mm portafilter and mug.' },
      { q: 'What is the fastest-heating 58mm machine?', a: 'The Breville Dual Boiler (6 minutes via actively heated group) and Profitec GO (6–7 minutes via Fast Heat-Up overshoot).' },
    ],
  },
  {
    slug: 'light-roast-64mm-flat-burr-guide',
    title: 'Light Roast Espresso: 64mm Flat Burr & PID Guide',
    description: 'Why light single-origin beans taste sour on entry conical grinders. Learn the 64mm flat-burr, 203°F PID, and pre-infusion formula.',
    badge: 'Light Roast Clarity',
    quickAnswer: 'Light roasts are dense and resist extraction. Never skimp on the grinder: start with a 64mm flat-burr DF64 Gen 2, pair it with an adjustable 202°F–205°F PID machine (Breville Dual Boiler or Profitec GO), and pull 1:2.5–1:3 ratios.',
    deepLinkQuery: '?drinks=2&milk=10&heatup=medium&budget=2200&roast=light',
    recommendedMachineId: 'breville-dual-boiler',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$1,500–$2,400 total',
    scaMetrics: ['Brew temp: 202°F–205°F', 'Ratio: 1:2.5 to 1:3', 'Burr geometry: 64mm+ flat', 'Target EY: 20.5%–22.5%'],
    sections: [
      {
        heading: 'Why 64mm Flat Burrs Beat Conicals on Light Roasts',
        body: 'Dense, lightly roasted Ethiopian and Kenyan coffees shatter differently than brittle dark roasts. Conical burrs produce a wide bimodal grind with excess fines that choke flow before the larger boulders finish extracting—leaving a sour-and-bitter cup. 64mm flat burrs narrow the particle distribution so you can grind finer, push 21–22% SCA extraction yield, and taste clean berry sweetness.',
      },
      {
        heading: 'Temperature & Flow Control Matter More Than 9-Bar Dogma',
        body: 'At 9 bar flat, fine light-roast pucks channel easily. Programmable 6–10 second low-pressure pre-infusion (Breville Dual Boiler) or a manual flow-control paddle (Lelit Bianca V3) saturates the puck gently at 2–3 bar, preventing channeling and cutting sourness immediately.',
      },
    ],
    walkAwayRule: 'Walk away from all-in-one machines with integrated 40mm conical burrs if 70%+ of your bags are light single-origins—you will fight sour shots from Day 1.',
    faqs: [
      { q: 'Do I need 83mm burrs for light-roast espresso?', a: 'No. 64mm DLC or SSP flat burrs already unlock 90%+ of light-roast clarity at less than half the cost of 83mm grinders.' },
      { q: 'What brew temperature should I start with for light roasts?', a: 'Start at 203°F (95°C) and pull 18g in to 45g out in 26–32 seconds.' },
    ],
  },
  {
    slug: 'dual-boiler-vs-heat-exchanger',
    title: 'Dual Boiler vs Heat Exchanger (HX): 2026 Verdict',
    description: 'Stop guessing cooling flushes. Compare Dual Boiler PID vs modern Brew-Priority HX on temperature accuracy, steam power, and counter width.',
    badge: 'Boiler Architecture',
    quickAnswer: 'Choose a Dual Boiler (Breville Dual Boiler or Lelit Bianca V3) when brew-temperature precision, fast heat-up, or light-roast profiling matters. Choose a modern Brew-Priority HX (Lelit Mara X) only when you need a narrow 22cm E61 footprint for medium/dark milk drinks.',
    deepLinkQuery: '?drinks=5&milk=70&heatup=patient&budget=2200&roast=medium',
    recommendedMachineId: 'breville-dual-boiler',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$2,000–$3,500 total',
    scaMetrics: ['Dual Boiler brew variance: ±1°F', 'HX Brew-Priority variance: ±3°F', 'Simultaneous steam: Both', 'E61 warm-up: 18–20 min'],
    sections: [
      {
        heading: 'How HX vs Dual Boiler Physics Actually Differ',
        body: 'A Heat Exchanger runs one large steam boiler at ~255°F–264°F and routes fresh brew water through a copper/stainless tube inside it. If the machine idles for 30 minutes, water in that tube overheats—requiring cooling flushes on classic HX units. Dual Boilers physically separate the 200°F brew boiler from the 270°F steam boiler so neither compromises the other.',
      },
      {
        heading: 'When a Modern HX Still Makes Sense',
        body: 'The Lelit Mara X solved classic HX overheating with dual temperature probes in Brew-Priority mode, packing full E61 steam authority into a 22cm-wide stainless body. If you drink medium/dark lattes and have limited counter width, an HX remains a compact workhorse.',
      },
    ],
    walkAwayRule: 'Walk away from both Dual Boilers and HX machines if you drink 1–2 straight espressos daily and rarely steam milk—a Profitec GO single boiler is simpler, faster to heat, and $650 cheaper.',
    faqs: [
      { q: 'Do Dual Boilers trip standard 15A US kitchen breakers?', a: 'No. UL 1082 home dual boilers either stay under 1,700W total (BES920) or alternate boiler elements at 1,400W peak (Lelit Bianca V3).' },
      { q: 'Which architecture is cheaper to descale and maintain?', a: 'Both require softened 40–75 ppm water; single-boiler HX machines have one fewer boiler assembly, while Dual Boilers avoid HX thermosyphon scale buildup.' },
    ],
  },
  {
    slug: '1000-dollar-machine-vs-grinder-split',
    title: '$1,000 Espresso Budget: Machine vs Grinder Split',
    description: 'The #1 beginner mistake is spending $850 on the machine and $150 on the grinder. See the exact 55/45 split that beats $1,500 setups.',
    badge: 'Budget Blueprint',
    quickAnswer: 'Split a $1,000 budget roughly 55% machine / 45% grinder: Breville Bambino Plus ($500) + Turin DF64 Gen 2 ($400) + $100 for a 0.1g shot scale, WDT tool, and NSF water filter pitcher.',
    deepLinkQuery: '?drinks=3&milk=65&heatup=fast&budget=1000&roast=medium',
    recommendedMachineId: 'breville-bambino-plus',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$950–$1,050 total',
    scaMetrics: ['Grinder share: 40%–45%', 'Dose accuracy: ±0.1g scale', 'Puck prep: 0.35mm WDT', 'Water target: 50–75 ppm'],
    sections: [
      {
        heading: 'Why Grinder Burrs Control 70% of Cup Quality',
        body: 'An espresso machine is essentially a hot-water pump pushing 200°F water at 9 bar. If your grinder produces uneven boulders and dust, even a $3,000 Lelit Bianca V3 will channel and taste simultaneously sour and bitter. A $400 64mm flat-burr DF64 Gen 2 paired with a $500 Bambino Plus consistently out-tastes a $1,200 machine paired with a $150 blade or stepped grinder.',
      },
      {
        heading: 'The $100 Accessory Floor (Skip the Fluff)',
        body: 'Spend your last $100 on three items that measurably improve extraction: a 0.1g waterproof scale with shot timer (~$30), a 0.35mm needle WDT tool (~$15), and an NSF-certified water softening pitcher or in-tank filter (~$35). Skip expensive leveling wedges and fancy knock boxes until later.',
      },
    ],
    walkAwayRule: 'Walk away from $1,000 all-in-one combo machines if you plan to treat espresso as a hobby—upgrading an integrated grinder later forces you to replace or work around the entire machine.',
    faqs: [
      { q: 'Should I choose Gaggia Classic E24 instead of Bambino Plus at $1,000?', a: 'Only if you want a 58mm brass chassis for DIY modding and do not mind 8–10 minute heat-up and temp-surfing.' },
      { q: 'Can I spend $650 on a Niche Zero and $350 on a machine?', a: 'Yes—pairing a Niche Zero with a base Bambino ($300) is an outstanding medium/dark latte blueprint.' },
    ],
  },
  {
    slug: 'single-boiler-milk-workflow-limits',
    title: 'Single Boiler Milk Limits: How Many Lattes?',
    description: 'Exact stopwatch timing for 1, 2, and 4 lattes on a Profitec GO or Gaggia Classic E24. Know when a single boiler works—and when it frustrates.',
    badge: 'Workflow Math',
    quickAnswer: 'A PID single boiler (Profitec GO) is effortless for 1–2 lattes per session (under 4 minutes total). Once you routinely make 3–4+ consecutive milk drinks, the 45-second heat-up/cooldown purge loop becomes a daily bottleneck.',
    deepLinkQuery: '?drinks=2&milk=50&heatup=medium&budget=1400&roast=medium',
    recommendedMachineId: 'profitec-go',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$1,400–$1,550 total',
    scaMetrics: ['1 Latte: ~2.5 min', '2 Lattes (batched): ~4.5 min', '4 Lattes: ~11+ min', 'Steam ramp: ~45 sec'],
    sections: [
      {
        heading: 'The Batch-Pull Trick for 2 Lattes',
        body: 'Never brew, steam, cool down, brew, and steam again for two drinks. Pull both double espressos first while the boiler sits at 200°F, flip the steam switch once, wait 45 seconds to hit 266°F, purge condensation, and steam 10–12 oz of milk in a single larger pitcher to split between both cups.',
      },
      {
        heading: 'Where Single Boilers Hit a Hard Wall',
        body: 'If you host guests who want staggered drinks—one decaf cappuccino now, two oat lattes 4 minutes later—you must vent steam and run water through the group to refill the boiler and drop temperature back to 200°F. At 3+ staggered milk drinks per morning, a Dual Boiler or ThermoJet pays for itself in sanity.',
      },
    ],
    walkAwayRule: 'Walk away from single boilers if two people in your house make separate lattes 10 minutes apart and nobody remembers to purge and refill the boiler.',
    faqs: [
      { q: 'Does steaming dry out a single boiler?', a: 'You should always refill the boiler by running the pump briefly after steaming so the heating element stays fully submerged.' },
      { q: 'Why does the Profitec GO steam better than older single boilers?', a: 'Its 400mL insulated brass boiler holds significantly more steam volume and recovers pressure faster than small 100mL aluminum boilers.' },
    ],
  },
  {
    slug: '54mm-vs-58mm-portafilter-extraction',
    title: '54mm vs 58mm Portafilter: Real Extraction Diff',
    description: 'Does a 58mm commercial portafilter actually taste better than 54mm? Compare puck depth, channeling resistance, and aftermarket baskets.',
    badge: 'Extraction Science',
    quickAnswer: 'In blind taste tests on medium/dark roasts, 54mm and 58mm taste nearly identical—54mm’s deeper puck actually forgives minor grind errors. Choose 58mm for light-roast precision baskets (IMS/VST) and lifetime accessory compatibility.',
    deepLinkQuery: '?drinks=3&milk=40&heatup=medium&budget=1500&roast=medium',
    recommendedMachineId: 'profitec-go',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$900–$1,600 total',
    scaMetrics: ['54mm area: 22.9 cm²', '58mm area: 26.4 cm²', 'Puck depth diff: +15% on 54mm', 'Standard 18g dose: Both'],
    sections: [
      {
        heading: 'Puck Geometry: Deeper 54mm vs Wider 58mm',
        body: 'At an identical 18g coffee dose, a 54mm basket creates a ~15% thicker coffee bed than a 58mm basket. That extra vertical depth adds natural hydraulic resistance, letting you grind slightly coarser with fewer high-speed channels—a quiet advantage for beginners on a Breville Bambino Plus.',
      },
      {
        heading: 'Why Enthusiasts Still Migrate to 58mm',
        body: 'A shallower 58mm puck extracts slightly more evenly from top to bottom when paired with a high-uniformity 64mm flat-burr grinder, and every competition basket (VST, IMS, Pullman), self-leveling tamper, and puck screen is built around the 58mm commercial standard.',
      },
    ],
    walkAwayRule: 'Walk away from buying an inferior non-PID 58mm machine just to chase portafilter diameter—a PID-stabilized 54mm Bambino Plus + 64mm flat-burr grinder beats a sloppy 58mm setup every morning.',
    faqs: [
      { q: 'Can I reuse 54mm tampers if I upgrade to a 58mm machine?', a: 'No. Tampers, dosing funnels, and puck screens are diameter-specific, so only buy budget 54mm tools if you plan to upgrade within a year.' },
      { q: 'Are IMS precision baskets available for 54mm?', a: 'Yes—IMS makes 54mm competition baskets for Breville machines, narrowing the gap further.' },
    ],
  },
  {
    slug: 'home-espresso-water-hardness-descaling',
    title: 'Espresso Water Hardness & Descaling Spec (SCA)',
    description: 'Hard tap water destroys espresso boilers in 18 months. Follow SCA 40–75 ppm hardness targets and NSF filtration rules to protect your machine.',
    badge: 'Boiler Longevity',
    quickAnswer: 'Target SCA water specs: 40–75 ppm total hardness, 40 ppm alkalinity, and 50–150 ppm TDS. Never use pure distilled water (it corrodes boilers and tastes flat) and never use hard 200+ ppm tap water without an NSF softening filter.',
    deepLinkQuery: '?drinks=3&milk=60&heatup=medium&budget=1600&roast=medium',
    recommendedMachineId: 'profitec-go',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$35–$60/yr water care',
    scaMetrics: ['SCA TDS: 75–150 ppm', 'Total Hardness: 40–75 ppm', 'pH Target: 6.8–7.4', 'Filter swap: Every 60 days'],
    sections: [
      {
        heading: 'Why Tap Water Kills Boilers Faster Than Heavy Use',
        body: 'Heating water above 195°F precipitates calcium and magnesium carbonate onto heating elements, 3-way solenoid valves, and temperature probes. Dual-boiler machines are especially expensive to descale at a service bench ($250–$400). Spending $45/year on an NSF-certified ion-exchange pitcher or remineralized RO water prevents 90% of warranty claims.',
      },
      {
        heading: 'The Distilled + Mineral Packet Alternative',
        body: 'If your municipal tap water exceeds 180 ppm hardness, buy $1.30/gallon distilled water and add an espresso-specific mineral packet (such as Third Wave Water Espresso Profile) calibrated for low-scale potassium/magnesium buffering.',
      },
    ],
    walkAwayRule: 'Walk away from vinegar descaling—acetic acid degrades rubber boiler gaskets and leaves persistent flavor taint. Use only citric or sulfamic espresso descalers on single boilers and ThermoJets, and follow manufacturer guidance on dual boilers.',
    faqs: [
      { q: 'Does a standard Brita carbon pitcher prevent espresso scale?', a: 'No. Basic activated-carbon pitchers remove chlorine taste but do not remove enough calcium hardness; look for an ion-exchange softening cartridge (BWT Penguin / Peak Water) or remineralized distilled water.' },
      { q: 'Can zero-TDS distilled water damage my machine?', a: 'Yes—water-level sensors in brass/stainless boilers rely on mineral conductivity to detect tank/boiler fill levels, and zero-mineral water leaches metals over time.' },
    ],
  },
  {
    slug: 'under-600-beginner-espresso-blueprint',
    title: 'Best Under-$600 Beginner Espresso Setup (2026)',
    description: 'Strict $600 total budget? Compare the Ninja Luxe Café all-in-one vs Breville Bambino + hand/entry grinder without wasting money on junk.',
    badge: 'Entry Budget',
    quickAnswer: 'Under $600 all-in, choose the Ninja Luxe Café Premier if you want zero-stress electric grinding + weight-based dosing, or pair a Breville Bambino with a quality $150–$200 burr grinder if you plan to upgrade later.',
    deepLinkQuery: '?drinks=2&milk=70&heatup=fast&budget=600&roast=medium',
    recommendedMachineId: 'ninja-luxe-cafe',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$500–$600 total',
    scaMetrics: ['Brew pressure: 9 bar', 'Heat-up: <30 sec', 'Target bean age: 7–30 days', 'Cost/latte: ~$1.15'],
    sections: [
      {
        heading: 'Avoid the $150 Fake-Espresso Trap',
        body: 'Sub-$200 department-store machines run 15-bar pressurized plastic portafilters with erratic 180°F–215°F thermoblocks. They produce airy foam rather than real emulsified espresso crema. Starting at the $500–$600 tier with genuine 9-bar OPV and digital PID cuts out years of frustrating upgrades.',
      },
      {
        heading: 'Fresh Beans Beat Expensive Accessories',
        body: 'On a $600 budget, buy whole beans roasted within the past 7–30 days from a local roaster (printed "Roasted On" date, never a "Best By" date). Stale supermarket beans cannot build puck resistance regardless of machine price.',
      },
    ],
    walkAwayRule: 'Walk away from buying a $500 Gaggia Classic E24 if you have $0 left for a real espresso grinder—an unpressurized 58mm basket will gush watery shots without an espresso-capable burr grinder.',
    faqs: [
      { q: 'Can I use a $60 blade grinder for espresso?', a: 'No. Blade grinders cannot produce uniform fine particles; if you must use pre-ground coffee temporarily, use the pressurized dual-wall basket.' },
      { q: 'How fast does a $600 espresso setup pay for itself?', a: 'At two $6.00 café lattes per day, a $600 setup plus beans breaks even in under 9 weeks.' },
    ],
  },
  {
    slug: '2000-dollar-endgame-home-coffee-bar',
    title: '$2,000–$2,500 Home Espresso Bar Blueprint',
    description: 'The sweet spot of diminishing returns: Breville Dual Boiler or Lelit Mara X + 64mm flat or 63mm conical grinder. Zero compromises.',
    badge: 'Endgame Value',
    quickAnswer: 'Between $2,000 and $2,500, the Breville Dual Boiler ($1,700) + Turin DF64 Gen 2 ($400) delivers 95% of a $6,000 café bar’s cup quality, with 6-minute mornings, simultaneous milk steaming, and light-roast pre-infusion.',
    deepLinkQuery: '?drinks=5&milk=70&heatup=medium&budget=2400&roast=light',
    recommendedMachineId: 'breville-dual-boiler',
    recommendedGrinderId: 'df64-gen-2',
    targetBudget: '$2,100–$2,500 total',
    scaMetrics: ['58mm Dual PID: ±1°F', '64mm Flat Burr: <0.2g ret.', 'Simultaneous steam: 16 sec', 'Circuit: 15A dedicated'],
    sections: [
      {
        heading: 'Where Diminishing Returns Actually Start',
        body: 'Jumping from $600 to $2,200 transforms your morning: true 58mm thermal stability, simultaneous steam authority, and 64mm flat-burr clarity. Jumping from $2,200 to $5,000 buys rotary-pump silence, plumbed-in water lines, walnut aesthetics, and manual flow paddles—wonderful luxuries, but modest gains in the cup.',
      },
      {
        heading: 'Counter Ergonomics & 15A Electrical Planning',
        body: 'Reserve 65cm of linear counter width (37cm machine + 15cm grinder + 13cm tamping mat) and verify overhead cabinet clearance (at least 46cm) so you can top-fill the 2.5L water reservoir without sliding a 30-lb machine forward.',
      },
    ],
    walkAwayRule: 'Walk away from a $2,200 Dual Boiler if your morning routine is strictly 1 single espresso and zero milk—put $1,050 into a Profitec GO and $700 into an upgraded grinder instead.',
    faqs: [
      { q: 'Should I choose Lelit Mara X or Breville Dual Boiler at $2,200?', a: 'Pick Breville Dual Boiler for 6-minute warm-up and light-roast PID precision; pick Lelit Mara X if you want a narrow 22cm stainless Italian E61 chassis.' },
      { q: 'Do I need a 20A outlet for a $2,200 dual boiler?', a: 'No—both the BES920 (1,700W) and Mara X (1,400W) plug into standard 15A US outlets; just avoid running a kettle or toaster on the same circuit simultaneously.' },
    ],
  },
];
