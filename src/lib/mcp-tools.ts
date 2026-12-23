import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import { ESPRESSO_GEAR, GEAR_BY_ID, sizeEspressoSetup } from '../data/espresso';

export const SITE_MCP_QUERIES: string[] = [
  'Size a home espresso machine and grinder by daily lattes, heat-up time, roast profile, and budget',
  'Compare 2026 home espresso machines and grinders (Breville, Profitec, Lelit, Gaggia, Ninja, DF64, Niche Zero)',
  `Look up ${SITE.name} SCA water hardness and 5-year coffee bar TCO guides`,
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'size_espresso_setup',
    description:
      'Calculate recommended home espresso boiler architecture, primary machine, flat vs conical grinder, brew/steam temperatures, and 5-year coffee-bean & filter TCO.',
    inputSchema: {
      type: 'object',
      properties: {
        drinksPerDay: { type: 'number', description: 'Daily espresso/milk drinks (1-12). Default 3.' },
        milkSharePct: { type: 'number', description: 'Percentage of milk drinks (0-100). Default 60.' },
        heatupTolerance: {
          type: 'string',
          enum: ['fast', 'medium', 'patient'],
          description: 'Morning heat-up tolerance: fast (<3 min), medium (5-10 min), patient (15-25 min).',
        },
        budgetUsd: { type: 'number', description: 'Total machine + grinder budget in USD (500-4000). Default 1200.' },
        roastProfile: {
          type: 'string',
          enum: ['dark', 'medium', 'light'],
          description: 'Primary roast profile: dark, medium, or light.',
        },
      },
    },
    handler: async (args: Record<string, unknown>) => {
      const res = sizeEspressoSetup({
        drinksPerDay: typeof args.drinksPerDay === 'number' ? args.drinksPerDay : 3,
        milkSharePct: typeof args.milkSharePct === 'number' ? args.milkSharePct : 60,
        heatupTolerance:
          args.heatupTolerance === 'fast' || args.heatupTolerance === 'medium' || args.heatupTolerance === 'patient'
            ? args.heatupTolerance
            : 'fast',
        budgetUsd: typeof args.budgetUsd === 'number' ? args.budgetUsd : 1200,
        roastProfile:
          args.roastProfile === 'dark' || args.roastProfile === 'medium' || args.roastProfile === 'light'
            ? args.roastProfile
            : 'medium',
      });
      return {
        verdict: res.verdictHeadline,
        boilerArchitecture: res.boilerTitle,
        machine: {
          id: res.machine.id,
          name: res.machine.name,
          heatup: res.machine.heatupDisplay,
          portafilterMm: res.machine.portafilterMm,
          msrpTier: res.machine.msrpTier,
        },
        grinder: {
          id: res.grinder.id,
          name: res.grinder.name,
          burrType: res.grinder.burrType,
          msrpTier: res.grinder.msrpTier,
        },
        recommendedBurrMm: res.burrMm,
        brewTempF: res.brewTempF,
        steamTempF: res.steamTempF,
        lightRoastWarning: res.lightRoastWarning,
        fiveYearTcoUsd: res.fiveYearTotalUsd,
        fiveYearSavingsVsCafeUsd: res.fiveYearSavingsUsd,
        costPerDrinkUsd: res.costPerDrinkUsd,
        circuitNote: res.circuitNote,
        walkAwayWarning: res.walkAwayWarning,
        url: `${SITE.url}/`,
      };
    },
  },
  {
    name: 'compare_espresso_machines',
    description:
      'Compare two verified 2026 home espresso machines or grinders side by side by ID (e.g. breville-bambino-plus, gaggia-classic-e24, profitec-go, breville-dual-boiler, lelit-mara-x, lelit-bianca-v3, df64-gen-2, niche-zero).',
    inputSchema: {
      type: 'object',
      properties: {
        firstId: { type: 'string', description: 'First gear ID from EspressoSizer catalog.' },
        secondId: { type: 'string', description: 'Second gear ID from EspressoSizer catalog.' },
      },
      required: ['firstId', 'secondId'],
    },
    handler: async (args: Record<string, unknown>) => {
      const a = GEAR_BY_ID[String(args.firstId || '')];
      const b = GEAR_BY_ID[String(args.secondId || '')];
      if (!a || !b) {
        return {
          error: 'Unknown gear ID. Valid IDs listed below.',
          validIds: ESPRESSO_GEAR.map((g) => g.id),
        };
      }
      return {
        comparison: `${a.name} vs ${b.name}`,
        first: {
          name: a.name,
          boiler: a.boilerLabel,
          heatup: a.heatupDisplay,
          portafilterMm: a.portafilterMm,
          burrType: a.burrType,
          hasPid: a.hasPid,
          msrpTier: a.msrpTier,
          bestFor: a.bestFor,
          walkAwayIf: a.walkAwayIf,
        },
        second: {
          name: b.name,
          boiler: b.boilerLabel,
          heatup: b.heatupDisplay,
          portafilterMm: b.portafilterMm,
          burrType: b.burrType,
          hasPid: b.hasPid,
          msrpTier: b.msrpTier,
          bestFor: b.bestFor,
          walkAwayIf: b.walkAwayIf,
        },
        catalogUrl: `${SITE.url}/compare/`,
      };
    },
  },
];
