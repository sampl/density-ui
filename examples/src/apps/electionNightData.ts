import paths from "../assets/election/state-paths.json";

export type Party = "democratic" | "republican";

export const candidates = {
  democratic: {
    fullName: "Elena Ward",
    surname: "Ward",
    party: "Democrat",
    initials: "EW",
    portrait: 4,
  },
  republican: {
    fullName: "Thomas Mercer",
    surname: "Mercer",
    party: "Republican",
    initials: "TM",
    portrait: 1,
  },
} as const;

const stateData = [
  // Census ID, postal abbreviation, electoral votes, expected votes (thousands),
  // Democratic vote share, precincts, and first snapshot with a race call.
  ["01", "AL", 9, 2320, 35.2, 1980, 0],
  ["02", "AK", 3, 340, 41.3, 403, null],
  ["04", "AZ", 11, 3470, 48.0, 1489, null],
  ["05", "AR", 6, 1180, 35.8, 2019, 0],
  ["06", "CA", 54, 15860, 60.4, 23750, 1],
  ["08", "CO", 10, 3290, 54.6, 3280, 1],
  ["09", "CT", 7, 1850, 58.8, 752, 0],
  ["10", "DE", 3, 510, 57.4, 437, 0],
  ["11", "DC", 3, 328, 90.3, 144, 0],
  ["12", "FL", 30, 11020, 44.0, 5954, 0],
  ["13", "GA", 16, 5250, 47.9, 2674, null],
  ["15", "HI", 4, 540, 62.8, 248, null],
  ["16", "ID", 4, 896, 30.1, 960, 1],
  ["17", "IL", 19, 5900, 57.4, 6557, 0],
  ["18", "IN", 11, 3060, 40.2, 5016, 0],
  ["19", "IA", 6, 1660, 43.6, 1653, 2],
  ["20", "KS", 6, 1350, 41.7, 3994, 0],
  ["21", "KY", 8, 2130, 36.7, 3686, 0],
  ["22", "LA", 8, 2070, 37.4, 3769, 0],
  ["23", "ME", 4, 832, 52.5, 572, 2],
  ["24", "MD", 10, 3050, 63.7, 2008, 0],
  ["25", "MA", 11, 3520, 64.0, 2003, 0],
  ["26", "MI", 15, 5540, 49.9, 4721, null],
  ["27", "MN", 10, 3270, 51.5, 4103, 2],
  ["28", "MS", 6, 1170, 37.2, 1797, 0],
  ["29", "MO", 10, 3020, 41.2, 3350, 0],
  ["30", "MT", 4, 619, 39.0, 669, 1],
  ["31", "NE", 5, 950, 39.6, 1419, 1],
  ["32", "NV", 6, 1450, 48.4, 2220, null],
  ["33", "NH", 4, 821, 51.6, 322, 2],
  ["34", "NJ", 14, 4370, 54.1, 6377, 0],
  ["35", "NM", 5, 970, 52.8, 1927, 1],
  ["36", "NY", 28, 8650, 58.3, 12736, 0],
  ["37", "NC", 16, 5730, 48.5, 2660, null],
  ["38", "ND", 3, 366, 30.5, 400, 0],
  ["39", "OH", 17, 5770, 43.8, 8933, 0],
  ["40", "OK", 7, 1550, 31.7, 1984, 0],
  ["41", "OR", 8, 2380, 55.2, 1318, 1],
  ["42", "PA", 19, 7090, 49.7, 9159, null],
  ["44", "RI", 4, 505, 59.4, 414, 0],
  ["45", "SC", 9, 2640, 42.2, 2257, 0],
  ["46", "SD", 3, 424, 33.7, 696, 0],
  ["47", "TN", 11, 3180, 35.5, 1879, 0],
  ["48", "TX", 40, 11440, 42.0, 9356, 0],
  ["49", "UT", 6, 1500, 36.1, 2387, 1],
  ["50", "VT", 3, 370, 66.1, 285, 0],
  ["51", "VA", 13, 4550, 53.6, 2649, 0],
  ["53", "WA", 12, 4010, 58.9, 7163, 1],
  ["54", "WV", 4, 768, 29.7, 1708, 0],
  ["55", "WI", 10, 3390, 49.6, 3649, null],
  ["56", "WY", 3, 280, 25.8, 483, 0],
] as const;

const battlegroundData = [
  // State, polling margin for Ward, and observed Ward share and reporting by snapshot.
  ["PA", 0.8, [49.0, 49.8, 50.0], [61, 72, 83]],
  ["GA", -1.3, [47.0, 48.1, 48.5], [76, 86, 92]],
  ["NC", -0.7, [48.0, 48.4, 48.6], [78, 89, 94]],
  ["MI", 1.9, [48.7, 50.1, 50.5], [42, 53, 64]],
  ["AZ", -1.5, [47.3, 47.9, 48.1], [39, 52, 59]],
  ["WI", 0.6, [49.2, 48.9, 49.6], [55, 67, 82]],
  ["NV", -0.2, [0, 48.5, 49.1], [0, 39, 54]],
] as const;

export const battlegrounds = battlegroundData.map(
  ([code, pollingMargin, shares, reporting]) => ({
    code,
    pollingMargin,
    shares,
    reporting,
  }),
);

const news = [
  {
    time: "11:27 PM",
    title: "Ward picks up Minnesota and New Hampshire",
    description:
      "Two more calls narrow the race. The seven battlegrounds remain open.",
  },
  {
    time: "11:18 PM",
    title: "Mercer wins Iowa’s six electoral votes",
    description:
      "Returns outside the largest cities put the state out of reach for Ward.",
  },
  {
    time: "11:04 PM",
    title: "West Coast calls give Ward a boost",
    description:
      "California, Oregon and Washington add 74 electoral votes to Ward’s total.",
  },
  {
    time: "10:58 PM",
    title: "Pennsylvania remains too close to call",
    description:
      "More mail ballots are expected from Philadelphia and its suburbs.",
  },
  {
    time: "10:42 PM",
    title: "Mercer holds Texas and Florida",
    description:
      "The two states account for 70 electoral votes and anchor Mercer’s early lead.",
  },
  {
    time: "10:31 PM",
    title: "In Michigan, the biggest counties are still counting",
    description:
      "Wayne and Oakland have released only part of their early vote.",
  },
  {
    time: "10:19 PM",
    title: "Ward holds New York and Illinois",
    description: "The first calls in the Northeast and Midwest are in.",
  },
] as const;

export const updates = [
  { time: "10:46 PM", wardChance: 54, news: news.slice(4) },
  { time: "11:06 PM", wardChance: 63, news: news.slice(2) },
  { time: "11:28 PM", wardChance: 71, news },
] as const;

export type Snapshot = 0 | 1 | 2;

export function getStateResults(snapshot: Snapshot) {
  return stateData.map(
    ([id, code, electoral, expected, share, precincts, call]) => {
      const battleground = battlegrounds.find((state) => state.code === code);
      const reporting =
        battleground?.reporting[snapshot] ??
        (code === "HI" && snapshot < 2
          ? 0
          : code === "AK"
            ? [0, 12, 21][snapshot]
            : Math.min(100, 72 + (Number(id) % 15) + snapshot * 7));
      const votes = Math.round(expected * 1000 * (reporting / 100));
      const wardShare = battleground?.shares[snapshot] ?? share;
      const ward = Math.round(votes * (wardShare / 100));
      const other = Math.round(votes * 0.016);
      const mercer = votes - ward - other;
      const leader: Party | null = votes
        ? ward >= mercer
          ? "democratic"
          : "republican"
        : null;
      const called = call !== null && snapshot >= call ? leader : null;

      return {
        ...paths[id],
        code,
        electoral,
        reporting,
        precincts,
        precinctsReporting: Math.round((precincts * reporting) / 100),
        votes,
        ward,
        mercer,
        other,
        leader,
        called,
      };
    },
  );
}

export type StateResult = ReturnType<typeof getStateResults>[number];

export function getNationalResults(states: StateResult[]) {
  const totals = {
    democratic: 0,
    republican: 0,
    votes: 0,
    ward: 0,
    mercer: 0,
    called: 0,
  };
  for (const state of states) {
    totals.votes += state.votes;
    totals.ward += state.ward;
    totals.mercer += state.mercer;

    if (state.called) {
      totals.called++;
      // In this snapshot, Ward wins NE-2 and Mercer wins ME-2.
      const splitVote = state.code === "ME" || state.code === "NE" ? 1 : 0;
      totals[state.called] += state.electoral - splitVote;
      if (splitVote) {
        totals[state.called === "democratic" ? "republican" : "democratic"]++;
      }
    }
  }
  return totals;
}

export function votePercent(votes: number, total: number) {
  return total ? `${((votes / total) * 100).toFixed(1)}%` : "—";
}
