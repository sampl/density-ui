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
  // Democratic vote share, precincts, and whether the statewide race has been called.
  ["01", "AL", 9, 2320, 35.2, 1980, true],
  ["02", "AK", 3, 340, 41.3, 403, false],
  ["04", "AZ", 11, 3470, 48.0, 1489, false],
  ["05", "AR", 6, 1180, 35.8, 2019, true],
  ["06", "CA", 54, 15860, 60.4, 23750, true],
  ["08", "CO", 10, 3290, 54.6, 3280, true],
  ["09", "CT", 7, 1850, 58.8, 752, true],
  ["10", "DE", 3, 510, 57.4, 437, true],
  ["11", "DC", 3, 328, 90.3, 144, true],
  ["12", "FL", 30, 11020, 44.0, 5954, true],
  ["13", "GA", 16, 5250, 47.9, 2674, false],
  ["15", "HI", 4, 540, 62.8, 248, false],
  ["16", "ID", 4, 896, 30.1, 960, true],
  ["17", "IL", 19, 5900, 57.4, 6557, true],
  ["18", "IN", 11, 3060, 40.2, 5016, true],
  ["19", "IA", 6, 1660, 43.6, 1653, false],
  ["20", "KS", 6, 1350, 41.7, 3994, true],
  ["21", "KY", 8, 2130, 36.7, 3686, true],
  ["22", "LA", 8, 2070, 37.4, 3769, true],
  ["23", "ME", 4, 832, 52.5, 572, false],
  ["24", "MD", 10, 3050, 63.7, 2008, true],
  ["25", "MA", 11, 3520, 64.0, 2003, true],
  ["26", "MI", 15, 5540, 49.9, 4721, false],
  ["27", "MN", 10, 3270, 51.5, 4103, false],
  ["28", "MS", 6, 1170, 37.2, 1797, true],
  ["29", "MO", 10, 3020, 41.2, 3350, true],
  ["30", "MT", 4, 619, 39.0, 669, true],
  ["31", "NE", 5, 950, 39.6, 1419, true],
  ["32", "NV", 6, 1450, 48.4, 2220, false],
  ["33", "NH", 4, 821, 51.6, 322, false],
  ["34", "NJ", 14, 4370, 54.1, 6377, true],
  ["35", "NM", 5, 970, 52.8, 1927, true],
  ["36", "NY", 28, 8650, 58.3, 12736, true],
  ["37", "NC", 16, 5730, 48.5, 2660, false],
  ["38", "ND", 3, 366, 30.5, 400, true],
  ["39", "OH", 17, 5770, 43.8, 8933, true],
  ["40", "OK", 7, 1550, 31.7, 1984, true],
  ["41", "OR", 8, 2380, 55.2, 1318, true],
  ["42", "PA", 19, 7090, 49.7, 9159, false],
  ["44", "RI", 4, 505, 59.4, 414, true],
  ["45", "SC", 9, 2640, 42.2, 2257, true],
  ["46", "SD", 3, 424, 33.7, 696, true],
  ["47", "TN", 11, 3180, 35.5, 1879, true],
  ["48", "TX", 40, 11440, 42.0, 9356, true],
  ["49", "UT", 6, 1500, 36.1, 2387, true],
  ["50", "VT", 3, 370, 66.1, 285, true],
  ["51", "VA", 13, 4550, 53.6, 2649, true],
  ["53", "WA", 12, 4010, 58.9, 7163, true],
  ["54", "WV", 4, 768, 29.7, 1708, true],
  ["55", "WI", 10, 3390, 49.6, 3649, false],
  ["56", "WY", 3, 280, 25.8, 483, true],
] as const;

const battlegroundData = [
  // State, polling margin for Ward, and observed Ward share and precincts reporting.
  ["PA", 0.8, 49.8, 72],
  ["GA", -1.3, 48.1, 86],
  ["NC", -0.7, 48.4, 89],
  ["MI", 1.9, 50.1, 53],
  ["AZ", -1.5, 47.9, 52],
  ["WI", 0.6, 48.9, 67],
  ["NV", -0.2, 48.5, 39],
] as const;

export const battlegrounds = battlegroundData.map(
  ([code, pollingMargin, wardShare, reporting]) => ({
    code,
    pollingMargin,
    wardShare,
    reporting,
  }),
);

const news = [
  {
    time: "11:04 PM",
    title: "West Coast calls give Ward a boost",
    description:
      "California, Oregon and Washington add 74 electoral votes to Ward’s total.",
  },
  {
    time: "11:02 PM",
    title: "Colorado stays with Ward",
    description:
      "Ward’s lead along the Front Range holds as more of the state finishes reporting.",
  },
  {
    time: "11:00 PM",
    title: "Mercer leads with most of Georgia reporting",
    description:
      "The statewide race is still open while several large counties around Atlanta finish counting.",
  },
  {
    time: "10:58 PM",
    title: "Pennsylvania remains too close to call",
    description:
      "More mail ballots are expected from Philadelphia and its suburbs.",
  },
  {
    time: "10:53 PM",
    title: "North Carolina waits on late urban returns",
    description:
      "Mercer leads statewide while ballots from the Charlotte and Raleigh areas are still being counted.",
  },
  {
    time: "10:49 PM",
    title: "Nevada’s first returns are still pending",
    description:
      "The six-electoral-vote state has yet to publish its first batch of counted ballots.",
  },
  {
    time: "10:44 PM",
    title: "Virginia goes to Ward",
    description:
      "A lead in Northern Virginia helps Ward secure the state’s 13 electoral votes.",
  },
  {
    time: "10:42 PM",
    title: "Mercer holds Texas and Florida",
    description:
      "The two states account for 70 electoral votes and anchor Mercer’s early lead.",
  },
  {
    time: "10:39 PM",
    title: "Wisconsin remains close",
    description:
      "Returns from Milwaukee and Dane counties are still coming in as the statewide margin narrows.",
  },
  {
    time: "10:36 PM",
    title: "Mercer takes Ohio",
    description:
      "The call adds 17 electoral votes to Mercer’s count as the focus shifts to nearby Michigan and Pennsylvania.",
  },
  {
    time: "10:34 PM",
    title: "New Jersey stays with Ward",
    description:
      "New Jersey adds 14 electoral votes to Ward’s total as more Northeast results come in.",
  },
  {
    time: "10:31 PM",
    title: "In Michigan, the biggest counties are still counting",
    description:
      "Wayne and Oakland have released only part of their early vote.",
  },
  {
    time: "10:26 PM",
    title: "Texas suburbs post more returns",
    description:
      "New batches from counties outside Houston and Dallas have done little to change Mercer’s statewide lead.",
  },
  {
    time: "10:19 PM",
    title: "Ward holds New York and Illinois",
    description: "The first calls in the Northeast and Midwest are in.",
  },
  {
    time: "10:13 PM",
    title: "Mercer wins Indiana and Kentucky",
    description:
      "The neighboring states give Mercer 19 electoral votes in the first wave of calls.",
  },
] as const;

export const electionSnapshot = { time: "11:06 PM", wardChance: 63, news };

export function getStateResults() {
  return stateData.map(
    ([id, code, electoral, expected, share, precincts, hasCall]) => {
      const battleground = battlegrounds.find((state) => state.code === code);
      const reporting =
        battleground?.reporting ??
        (code === "HI" ? 0 : code === "AK" ? 12 : 79 + (Number(id) % 15));
      const votes = Math.round(expected * 1000 * (reporting / 100));
      const wardShare = battleground?.wardShare ?? share;
      const ward = Math.round(votes * (wardShare / 100));
      const other = Math.round(votes * 0.016);
      const mercer = votes - ward - other;
      const leader: Party | null = votes
        ? ward >= mercer
          ? "democratic"
          : "republican"
        : null;
      const called = hasCall ? leader : null;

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

const pollingDays = [28, 21, 14, 10, 7, 3, 1];

export function getPollingHistory(code: StateResult["code"]) {
  const [, , , , expectedWardShare] = stateData.find(
    ([, stateCode]) => stateCode === code,
  )!;
  const expectedMargin = expectedWardShare * 2 - 98.4;
  const finalMargin =
    battlegrounds.find((battleground) => battleground.code === code)
      ?.pollingMargin ?? expectedMargin;
  let seed = (code.charCodeAt(0) << 8) | code.charCodeAt(1);
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const drift = (random() - 0.5) * 5;

  return pollingDays.map((daysBefore) => {
    const noise = (random() - 0.5) * 3;
    // Bring the synthetic trend to the final polling average where one exists.
    const margin = finalMargin + ((drift + noise) * (daysBefore - 1)) / 27;
    return {
      x: -daysBefore,
      y: Math.round(margin * 10) / 10,
      label: daysBefore === 1 ? "1 day before" : `${daysBefore} days before`,
    };
  });
}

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
