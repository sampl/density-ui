import {
  Avatar,
  Badge,
  Button,
  Canvas,
  CanvasOverlay,
  Dialog,
  DropdownMenu,
  Legend,
  LineChart,
  MapMarker,
  MeterLinear,
  Progress,
  Separator,
  Stat,
  Table,
  Tabs,
  Text,
  Timeline,
  ToggleGroup,
  View,
  Zoom,
  type LegendItem,
} from "density-ui/react";
import { ChevronDown, Maximize } from "lucide-react";
import {
  memo,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type Ref,
} from "react";
import { examplePortraits } from "../../examplePortraits";
import {
  battlegrounds,
  candidates,
  electionSnapshot,
  getNationalResults,
  getPollingHistory,
  getStateResults,
  votePercent,
  type Party,
  type StateResult,
} from "./electionNightData";
import "../example-app-root.css";
import "./election-night.css";

const formatVotes = new Intl.NumberFormat("en-US");
const parties = ["democratic", "republican"] as const;
const partyColors = { democratic: "blue", republican: "red" } as const;
const totalElectors = 538;
const neededToWin = 270;
const electionDeskTabs = [
  { id: "president", label: "President" },
  { id: "senate", label: "Senate" },
  { id: "house", label: "House" },
  { id: "governor", label: "Governor" },
  { id: "propositions", label: "Propositions" },
  { id: "turnout", label: "Turnout" },
];

function CandidateAvatar({ party }: { party: Party }) {
  const candidate = candidates[party];
  const portrait = examplePortraits[candidate.portrait];
  return (
    <Avatar
      alt=""
      className="election-portrait"
      color={partyColors[party]}
      fallback={candidate.initials}
      size="3xl"
      src={portrait.profileSrc}
    />
  );
}

function ElectoralCount({
  totals,
}: {
  totals: ReturnType<typeof getNationalResults>;
}) {
  const uncalled = totalElectors - totals.democratic - totals.republican;

  return (
    <View
      className="election-count"
      role="group"
      aria-label="Called electoral votes"
      padding="none"
      gap="sm"
    >
      <View
        columns={["fill", "max-content", "fill"]}
        className="election-count-header"
        layout="grid"
        align="center"
        padding="none"
        gap="md"
      >
        {parties.map((party) => (
          <View
            key={party}
            className={`election-candidate-name ${party}`}
            padding="none"
            gap="xl"
            align={party === "democratic" ? "start" : "end"}
          >
            <View
              gap="none"
              width="auto"
              align={party === "democratic" ? "start" : "end"}
            >
              <Text as="h2" fontFamily="default" size="3xl">
                {candidates[party].fullName}
              </Text>
              <Text size="xs">{candidates[party].party}</Text>
            </View>
            <Stat
              className="election-called-stat"
              color={partyColors[party]}
              value={totals[party]}
              fontFamily="default"
              size="3xl"
            />
          </View>
        ))}
        <View
          className="election-uncalled"
          align="center"
          padding="none"
          gap="none"
        >
          <Text size="xs" emphasis="secondary">
            Electoral votes
          </Text>
          <Text size="sm">
            <strong>{uncalled} uncalled</strong>
          </Text>
          <Text size="2xs" emphasis="tertiary">
            {neededToWin} to win
          </Text>
        </View>
      </View>
      <svg
        className="election-meter"
        viewBox={`0 0 ${totalElectors} 12`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          className="election-meter-base"
          width={totalElectors}
          height="12"
        />
        <rect
          className="election-meter-dem"
          width={totals.democratic}
          height="12"
        />
        <rect
          className="election-meter-rep"
          x={totalElectors - totals.republican}
          width={totals.republican}
          height="12"
        />
        <line
          className="election-meter-target"
          x1={neededToWin}
          x2={neededToWin}
          y1="0"
          y2="12"
        />
      </svg>
      <View
        role="group"
        aria-label="Popular vote"
        orientation="horizontal"
        justify="between"
        padding="none"
        gap="sm"
      >
        {parties.map((party) => {
          const votes = party === "democratic" ? totals.ward : totals.mercer;
          return (
            <Text key={party} size="2xs" emphasis="tertiary">
              {formatVotes.format(votes)} votes (
              {votePercent(votes, totals.votes)})
            </Text>
          );
        })}
      </View>
    </View>
  );
}

function stateStatus(state: StateResult) {
  if (state.called) return `Called for ${candidates[state.called].surname}`;
  if (state.leader) return `${candidates[state.leader].surname} leads`;
  return "Awaiting first returns";
}

function VoteShare({
  votes,
  total,
  party,
}: {
  votes: number;
  total: number;
  party?: Party;
}) {
  const share = total ? (votes / total) * 100 : 0;

  return (
    <span className="election-share-cell">
      <svg
        className={`election-share-bar ${party ?? ""}`}
        aria-hidden="true"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <rect className="election-meter-base" width="100" height="10" />
        <rect className="election-share-fill" width={share} height="10" />
      </svg>
      <Stat size="xs" value={votePercent(votes, total)} />
    </span>
  );
}

function StateCard({
  state,
  cardRef,
  id,
}: {
  state: StateResult;
  cardRef: Ref<HTMLDivElement>;
  id?: string;
}) {
  const columns = [
    { key: "candidate", header: "Candidate" },
    { key: "votes", header: "Votes" },
    { key: "share", header: "Share" },
  ];
  const rows = parties.map((party) => {
    const count = party === "democratic" ? state.ward : state.mercer;
    return {
      candidate: (
        <Text className={party} size="xs">
          {candidates[party].surname}
        </Text>
      ),
      votes: <Stat value={formatVotes.format(count)} />,
      share: <VoteShare votes={count} total={state.votes} party={party} />,
    };
  });

  return (
    <View
      padding="md"
      className="election-state-card"
      ref={cardRef}
      id={id}
      role="region"
      aria-label={`${state.name} results`}
      depth={2}
      border="border"
      size="sm"
      gap="xs"
    >
      <View
        justify="between"
        align="center"
        orientation="horizontal"
        padding="none"
      >
        <Text as="h3" className="election-editorial" size="2xl">
          {state.name}
        </Text>
        <Text emphasis="secondary" size="xs">
          {state.electoral} EV
        </Text>
      </View>
      <Text className={state.leader ?? undefined} size="xs">
        <strong>{stateStatus(state)}</strong>
      </Text>
      <Table
        className="election-state-table"
        size="xs"
        padding="sm"
        dividers
        columns={columns}
        rows={[
          ...rows,
          {
            candidate: (
              <Text size="xs" emphasis="secondary">
                Other
              </Text>
            ),
            votes: <Stat value={formatVotes.format(state.other)} />,
            share: <VoteShare votes={state.other} total={state.votes} />,
          },
        ]}
      />
      <Text size="2xs" emphasis="tertiary">
        {formatVotes.format(state.precinctsReporting)} of{" "}
        {formatVotes.format(state.precincts)} precincts reporting (
        {state.reporting}%)
      </Text>
      {state.called && (state.code === "ME" || state.code === "NE") && (
        <Text size="2xs" emphasis="secondary">
          {state.code === "ME"
            ? "Ward 3 EV · Mercer 1 EV"
            : "Mercer 4 EV · Ward 1 EV"}
        </Text>
      )}
    </View>
  );
}

const mapLegend: LegendItem[] = [
  { title: "Ward wins", color: partyColors.democratic },
  { title: "Ward leads", color: partyColors.democratic },
  { title: "Unreported", color: "neutral" },
  { title: "Mercer leads", color: partyColors.republican },
  { title: "Mercer wins", color: partyColors.republican },
];

const statesWithoutMapLabels = new Set<StateResult["code"]>([
  "DC",
  "DE",
  "NJ",
  "RI",
]);

// Compact labels and small offsets keep abbreviations clear of nearby borders.
const mapLabelOverrides: Partial<
  Record<StateResult["code"], { x?: number; y?: number; size?: "lg" | "xl" }>
> = {
  CT: { y: 189.5, size: "lg" },
  FL: { x: 774.4 },
  MA: { x: 897.9, y: 171.3, size: "lg" },
  MD: { x: 834.6, y: 257.5, size: "xl" },
  NH: { size: "lg" },
  VT: { size: "lg" },
};

function stateTransform(code: string) {
  return code === "AK" ? "translate(54 -5)" : undefined;
}

const originalMap = { x: -12, y: 0, width: 985, height: 619 };
const mapZoomLevels = [1, 1.25, 1.6, 2];

function mapViewBox(zoomLevel: number, center?: StateResult) {
  const zoom = mapZoomLevels[zoomLevel];
  const width = originalMap.width / zoom;
  const height = originalMap.height / zoom;
  const centerX = center
    ? center.x + (center.code === "AK" ? 54 : 0)
    : originalMap.x + originalMap.width / 2;
  const centerY = center
    ? center.y - (center.code === "AK" ? 5 : 0)
    : originalMap.y + originalMap.height / 2;
  const x = Math.max(
    originalMap.x,
    Math.min(centerX - width / 2, originalMap.x + originalMap.width - width),
  );
  const y = Math.max(
    originalMap.y,
    Math.min(centerY - height / 2, originalMap.y + originalMap.height - height),
  );
  return `${x} ${y} ${width} ${height}`;
}

function ResultsMap({ states }: { states: StateResult[] }) {
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const [pinned, setPinned] = useState<string>();
  const [zoomLevel, setZoomLevel] = useState(0);
  const [zoomCenter, setZoomCenter] = useState<string>();
  const plotRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mapSourceId = useId();
  const active = states.find(
    ({ code }) => code === (hovered ?? focused ?? pinned),
  );
  const select = (code: string) =>
    setPinned((previous) => (previous === code ? undefined : code));
  const activeCode = active?.code;
  const activeX = active?.x;
  const activeY = active?.y;
  const viewBox = mapViewBox(
    zoomLevel,
    states.find(({ code }) => code === zoomCenter),
  );

  const adjustZoom = (change: number) => {
    if (active) setZoomCenter(active.code);
    setZoomLevel((level) =>
      Math.max(0, Math.min(level + change, mapZoomLevels.length - 1)),
    );
  };

  useLayoutEffect(() => {
    const plot = plotRef.current;
    const card = cardRef.current;
    if (!plot || !card || !activeCode || activeX == null || activeY == null)
      return;
    const target = plot.querySelector<SVGGElement>(
      `[data-state-code="${activeCode}"]`,
    );
    if (!target?.getScreenCTM) return;

    const placeCard = () => {
      const matrix = target.getScreenCTM();
      if (!matrix) return;

      // A state's SVG coordinates stay stable as the pointer moves within its borders.
      const anchor = new DOMPoint(activeX, activeY).matrixTransform(matrix);
      const bounds = plot.getBoundingClientRect();
      const width = card.offsetWidth;
      const height = card.offsetHeight;
      const edge = 8;
      const gap = 14;
      const x = anchor.x - bounds.left;
      const y = anchor.y - bounds.top;
      const stateBounds = target.getBoundingClientRect();
      const right = stateBounds.right - bounds.left + gap;
      const left = stateBounds.left - bounds.left - gap - width;
      const below = stateBounds.bottom - bounds.top + gap;
      const above = stateBounds.top - bounds.top - gap - height;
      const maxLeft = bounds.width - width - edge;
      const maxTop = bounds.height - height - edge;
      const clamp = (position: number, max: number) =>
        Math.max(edge, Math.min(position, max));
      const placements = [
        { left: right, top: clamp(y - height / 2, maxTop) },
        { left, top: clamp(y - height / 2, maxTop) },
        { left: clamp(x - width / 2, maxLeft), top: below },
        { left: clamp(x - width / 2, maxLeft), top: above },
      ];
      const placement = placements.find(
        (position) =>
          position.left >= edge &&
          position.left <= maxLeft &&
          position.top >= edge &&
          position.top <= maxTop,
      ) ?? { left: clamp(right, maxLeft), top: clamp(y - height / 2, maxTop) };

      // eslint-disable-next-line examples/no-raw-styles -- Place the map callout horizontally within the measured canvas bounds.
      card.style.left = `${placement.left}px`;
      // eslint-disable-next-line examples/no-raw-styles -- Place the map callout vertically within the measured canvas bounds.
      card.style.top = `${placement.top}px`;
    };

    placeCard();
    const observer = new ResizeObserver(placeCard);
    observer.observe(plot);
    observer.observe(card);
    return () => observer.disconnect();
  }, [activeCode, activeX, activeY, viewBox]);

  return (
    <View
      role="region"
      aria-label="State-by-state results"
      padding="none"
      gap="none"
    >
      <Canvas
        className="election-map-plot"
        ref={plotRef}
        background={null}
        depth={0}
        overlays={
          <>
            <CanvasOverlay position="bottom-right" padding="none">
              <Zoom
                aria-label="Map zoom"
                emphasis="secondary"
                size="sm"
                zoomInDisabled={zoomLevel === mapZoomLevels.length - 1}
                zoomOutDisabled={zoomLevel === 0}
                onZoomIn={() => adjustZoom(1)}
                onZoomOut={() => adjustZoom(-1)}
              />
            </CanvasOverlay>
            <CanvasOverlay position="top-right" padding="none">
              <Button
                aria-label="Expand map"
                title="Expand map"
                emphasis="secondary"
                radius="sm"
                size="sm"
                square
              >
                <Maximize size={16} aria-hidden="true" />
              </Button>
            </CanvasOverlay>
          </>
        }
      >
        <svg
          className="election-map"
          viewBox={viewBox}
          role="group"
          aria-label="Presidential results map"
          aria-describedby={mapSourceId}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setHovered(undefined);
              setFocused(undefined);
              setPinned(undefined);
            }
          }}
        >
          <desc id={mapSourceId}>
            State boundaries from the U.S. Census Bureau.
          </desc>
          {states.map((state) => {
            const statusClass = state.called
              ? "called"
              : state.leader
                ? "leading"
                : "unreported";
            const label = mapLabelOverrides[state.code];
            return (
              <g
                key={state.code}
                role="button"
                tabIndex={0}
                aria-label={`${state.name}, ${state.electoral} electoral votes, ${stateStatus(state)}`}
                aria-pressed={pinned === state.code}
                className={`election-state ${state.leader ?? ""} ${statusClass}`}
                transform={stateTransform(state.code)}
                data-state-code={state.code}
                onMouseEnter={() => setHovered(state.code)}
                onMouseLeave={() => setHovered(undefined)}
                onFocus={(event) => {
                  setFocused(state.code);
                  if (
                    zoomLevel > 0 &&
                    event.currentTarget.matches(":focus-visible")
                  ) {
                    setZoomCenter(state.code);
                  }
                }}
                onBlur={() => setFocused(undefined)}
                onClick={() => select(state.code)}
                onKeyDown={(event) => {
                  if (event.key === " " || event.key === "Enter") {
                    event.preventDefault();
                    select(state.code);
                  }
                }}
              >
                <path d={state.path} />
                {state.code === "DC" && (
                  <circle cx={state.x} cy={state.y} r={4.5} />
                )}
                {!statesWithoutMapLabels.has(state.code) && (
                  <foreignObject
                    className="election-map-marker"
                    x={label?.x ?? state.x}
                    y={label?.y ?? state.y}
                    width={1}
                    height={1}
                    aria-hidden="true"
                  >
                    <MapMarker
                      label={state.code}
                      indicatorStyle="none"
                      size={label?.size ?? "3xl"}
                    />
                  </foreignObject>
                )}
              </g>
            );
          })}
          {active && (
            <g
              className="election-state-outline"
              transform={stateTransform(active.code)}
              aria-hidden="true"
              pointerEvents="none"
            >
              <path d={active.path} />
              {active.code === "DC" && (
                <circle cx={active.x} cy={active.y} r={4.5} />
              )}
            </g>
          )}
        </svg>
        {active && <StateCard state={active} cardRef={cardRef} />}
      </Canvas>
      <Legend
        className="election-legend"
        role="group"
        aria-label="Map legend"
        items={mapLegend}
        size="xs"
      />
    </View>
  );
}

const StatePollingTrend = memo(function StatePollingTrend({
  state,
}: {
  state: StateResult;
}) {
  return (
    <LineChart
      aria-label={`${state.name} synthetic polling trend, Ward margin in percentage points`}
      className="election-polling-trend"
      data={getPollingHistory(state.code)}
      padding="none"
      size="2xs"
      spark
      scrubber
    />
  );
});

function AllStatesPanel({ states }: { states: StateResult[] }) {
  const [showPolls, setShowPolls] = useState(false);
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const panelRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardId = useId();
  const activeCode = hovered ?? focused;
  const active = states.find((state) => state.code === activeCode);
  const orderedStates = states
    .filter(({ code }) => code !== "DC")
    .map((state) => ({
      state,
      voteMargin: state.votes
        ? (Math.abs(state.ward - state.mercer) / state.votes) * 100
        : Infinity,
    }))
    // A state awaiting its first returns has no measured margin yet.
    .sort((a, b) => a.voteMargin - b.voteMargin);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const card = cardRef.current;
    const row = panel
      ?.querySelector(`[data-state-code="${activeCode}"]`)
      ?.closest("tr");
    if (!panel || !card || !row) return;
    const viewport = panel.closest(".dn-base-ui-scroll-area-viewport");

    const placeCard = () => {
      const bounds = panel.getBoundingClientRect();
      const target = row.getBoundingClientRect();
      const limits = viewport?.getBoundingClientRect();
      const scale = bounds.width / panel.offsetWidth || 1;
      const width = card.offsetWidth * scale;
      const height = card.offsetHeight * scale;
      const edge = 8 * scale;
      const gap = 10 * scale;
      const minX = (limits?.left ?? 0) + edge;
      const minY = (limits?.top ?? 0) + edge;
      const maxX = (limits?.right ?? window.innerWidth) - width - edge;
      const maxY = (limits?.bottom ?? window.innerHeight) - height - edge;
      const clamp = (value: number, min: number, max: number) =>
        Math.max(min, Math.min(value, max));
      const left = target.left - width - gap;
      const right = target.right + gap;
      const rowCenter = target.top + (target.height - height) / 2;
      const above = target.top - height - gap;
      const below = target.bottom + gap;
      const fitsBeside = left >= minX || right <= maxX;
      const x = fitsBeside
        ? left >= minX
          ? left
          : right
        : clamp(target.left, minX, maxX);
      const y = fitsBeside ? rowCenter : above >= minY ? above : below;
      // eslint-disable-next-line examples/no-raw-styles -- Keep the row callout's horizontal position aligned with the scaled table viewport.
      card.style.left = `${(x - bounds.left) / scale}px`;
      // eslint-disable-next-line examples/no-raw-styles -- Keep the row callout's vertical position aligned as the table scrolls.
      card.style.top = `${(clamp(y, minY, maxY) - bounds.top) / scale}px`;
    };

    placeCard();
    const observer = new ResizeObserver(placeCard);
    observer.observe(panel);
    observer.observe(card);
    if (viewport) observer.observe(viewport);
    viewport?.addEventListener("scroll", placeCard);
    return () => {
      observer.disconnect();
      viewport?.removeEventListener("scroll", placeCard);
    };
  }, [activeCode, showPolls]);

  return (
    <View
      ref={panelRef}
      role="region"
      aria-label="All states"
      overflow="visible"
      className="election-all-states-panel"
      padding="none"
      gap="none"
    >
      <View
        className="election-panel-heading"
        padding="none"
        orientation="horizontal"
        justify="end"
        align="center"
      >
        <ToggleGroup
          aria-label="State results view"
          size="xs"
          emphasis="secondary"
          items={[
            { value: "results", label: "Results" },
            { value: "polls", label: "Polls" },
          ]}
          value={[showPolls ? "polls" : "results"]}
          onValueChange={(value) => {
            if (value.length) setShowPolls(value[0] === "polls");
          }}
        />
      </View>
      <Table
        className="election-all-states-table"
        aria-label={
          showPolls ? "Pre-election polling averages" : "State returns"
        }
        scroll={false}
        columns={[
          { key: "state", header: "State", rowHeader: true },
          { key: "margin", header: showPolls ? "Polling avg." : "Vote margin" },
          ...(showPolls ? [{ key: "trend", header: "Trend" }] : []),
          { key: "reporting", header: showPolls ? "EV" : "Reporting" },
        ]}
        rows={orderedStates.map(({ state, voteMargin }) => {
          const pollingMargin = battlegrounds.find(
            ({ code }) => code === state.code,
          )?.pollingMargin;
          const leader = !showPolls
            ? state.leader
            : pollingMargin === undefined
              ? null
              : pollingMargin > 0
                ? "democratic"
                : "republican";
          const margin = showPolls ? Math.abs(pollingMargin ?? 0) : voteMargin;

          return {
            code: state.code,
            state: (
              <View
                orientation="horizontal"
                align="baseline"
                gap="sm"
                width="auto"
              >
                <Button
                  appearance="ghost"
                  emphasis="primary"
                  size="xs"
                  padding="none"
                  className="election-state-name"
                  data-state-code={state.code}
                  aria-details={activeCode === state.code ? cardId : undefined}
                  onFocus={() => setFocused(state.code)}
                  onBlur={() => setFocused(undefined)}
                  onClick={(event) => {
                    event.currentTarget.focus({ preventScroll: true });
                    setHovered(undefined);
                    setFocused(state.code);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setHovered(undefined);
                      setFocused(undefined);
                    }
                  }}
                >
                  {state.name}
                </Button>
                {!showPolls && (
                  <Text size="2xs" emphasis="tertiary">
                    <Stat value={`${state.electoral} EV`} />
                  </Text>
                )}
              </View>
            ),
            margin: (
              <Stat
                className={leader ?? undefined}
                size="xs"
                value={
                  leader
                    ? `${candidates[leader].surname} +${margin.toFixed(1)}`
                    : "—"
                }
              />
            ),
            trend: showPolls ? <StatePollingTrend state={state} /> : undefined,
            reporting: showPolls ? (
              <Stat size="xs" value={String(state.electoral)} />
            ) : (
              <View
                className="election-reporting"
                orientation="horizontal"
                align="center"
                justify="end"
                gap="xs"
                padding="none"
              >
                <Progress
                  className="election-reporting-bar"
                  size="2xs"
                  emphasis="primary"
                  value={state.reporting}
                  aria-label={`${state.name} precincts reporting`}
                />
                <Stat size="xs" value={`${state.reporting}%`} />
              </View>
            ),
          };
        })}
        onRowHover={(row) =>
          setHovered(typeof row?.code === "string" ? row.code : undefined)
        }
      />
      <Text className="election-panel-foot" size="2xs" emphasis="secondary">
        {showPolls
          ? "Poll averages for battlegrounds · Synthetic trends show Ward’s margin in points"
          : "Margins in percentage points · reporting reflects precincts"}
      </Text>
      {active && <StateCard state={active} cardRef={cardRef} id={cardId} />}
    </View>
  );
}

function Forecast() {
  const chance = electionSnapshot.wardChance;
  const odds = parties.map((party) => ({
    label: candidates[party].surname,
    value: party === "democratic" ? chance : 100 - chance,
    color: partyColors[party],
  }));
  return (
    <View
      overflow="hidden"
      className="election-forecast"
      role="region"
      aria-label="Chance of winning"
      depth={1}
      border="border"
      padding="none"
      gap="none"
    >
      <View
        border="block-end"
        orientation="horizontal"
        align="center"
        justify="between"
        padding="lg"
      >
        <Text as="h2" className="election-editorial" size="2xl">
          Chance of winning
        </Text>
      </View>
      <View padding="lg" gap="xs">
        <View
          orientation="horizontal"
          justify="between"
          align="center"
          padding="none"
        >
          {parties.map((party) => (
            <CandidateAvatar key={party} party={party} />
          ))}
        </View>
        <View gap="md">
          <View
            orientation="horizontal"
            justify="between"
            align="center"
            padding="none"
          >
            <Text size="xs" className="democratic">
              Ward <strong>{chance}%</strong>
            </Text>
            <Text size="xs" className="republican">
              Mercer <strong>{100 - chance}%</strong>
            </Text>
          </View>
          <MeterLinear
            aria-label="Candidate forecast odds"
            items={odds}
            size="lg"
            valueText={odds
              .map(({ label, value }) => `${label} ${value}%`)
              .join(", ")}
          />
          <Text size="2xs" emphasis="tertiary">
            Model estimate based on returns and pre-election polls.
          </Text>
        </View>
      </View>
    </View>
  );
}

function News() {
  return (
    <View
      role="region"
      aria-label="Election desk updates"
      padding="none"
      gap="none"
    >
      <Separator />
      <View
        className="election-panel-heading"
        orientation="horizontal"
        align="center"
        justify="between"
        padding="none"
      >
        <Text as="h2" className="election-editorial" size="2xl">
          From the election desk
        </Text>
      </View>
      <View padding="md" emphasis="secondary">
        <Timeline
          role="list"
          size="lg"
          items={electionSnapshot.news.map((item) => ({
            id: item.time,
            title: (
              <Text title role="heading" aria-level={3} emphasis="secondary">
                {item.title}
              </Text>
            ),
            subtitle: item.description,
            meta: item.time,
          }))}
        />
      </View>
    </View>
  );
}

const newsCategories = [
  {
    id: "ledger-us",
    label: "US",
    headline: "States prepare for a long night of counting",
  },
  {
    id: "ledger-world",
    label: "World",
    headline: "Coastal cities agree to share flood forecasts",
  },
  {
    id: "election-results",
    label: "Business",
  },
  {
    id: "ledger-culture",
    label: "Culture",
    headline: "A traveling exhibit brings local archives into view",
  },
  {
    id: "ledger-sports",
    label: "Sports",
    headline: "The Harbor City Comets clinch a playoff berth",
  },
  {
    id: "ledger-games",
    label: "Games",
    headline: "Today’s crossword takes a tour of state capitals",
  },
  {
    id: "ledger-science",
    label: "Science",
    headline: "Researchers map an underwater canyon in greater detail",
    overflow: true,
  },
  {
    id: "ledger-health",
    label: "Health",
    headline: "A network of clinics expands evening hours",
    overflow: true,
  },
  {
    id: "ledger-travel",
    label: "Travel",
    headline: "A new rail route connects three mountain towns",
    overflow: true,
  },
];

function NewsSectionPreviews() {
  return newsCategories
    .filter(({ headline }) => headline)
    .map(({ id, label, headline }) => (
      <View
        padding="md"
        key={id}
        id={id}
        className="election-section-preview"
        role="region"
        aria-label={`${label} news preview`}
        depth={1}
        border="border"
        gap="sm"
        tabIndex={-1}
      >
        <Text as="h2" className="election-editorial" size="2xl">
          {label}
        </Text>
        <Text size="sm">{headline}</Text>
        <Text size="xs" emphasis="secondary">
          Fictional headline from The Daily Ledger.
        </Text>
        <Text size="sm">
          <a href="#election-results">Back to election results</a>
        </Text>
      </View>
    ));
}

function ElectionMasthead() {
  return (
    <>
      <View
        role="group"
        aria-label="The Daily Ledger"
        border="block-end"
        className="example-centered-bar election-masthead election-news-toolbar"
        padding="none"
        layout="grid"
        orientation="horizontal"
        align="center"
        gap="none"
      >
        <View
          orientation="horizontal"
          align="center"
          width="auto"
          padding="none"
          gap="none"
        >
          <Text className="election-wordmark" size="3xl">
            The Daily Ledger
          </Text>
        </View>
        <View
          orientation="horizontal"
          align="center"
          width="auto"
          padding="none"
          gap="none"
        >
          <View
            className="election-news-categories"
            role="group"
            aria-label="News sections"
            orientation="horizontal"
            align="center"
            gap="lg"
            padding="none"
          >
            {newsCategories
              .filter(({ overflow }) => !overflow)
              .map(({ id, label }) => (
                <Text key={id} size="sm" emphasis="secondary">
                  <a href={`#${id}`}>{label}</a>
                </Text>
              ))}
            <DropdownMenu
              size="sm"
              items={newsCategories
                .filter(({ overflow }) => overflow)
                .map(({ id, label }) => ({
                  id,
                  title: label,
                  type: "link",
                  href: `#${id}`,
                }))}
              trigger={
                <Button
                  size="sm"
                  appearance="ghost"
                  emphasis="secondary"
                  padding="none"
                >
                  More <ChevronDown size={13} aria-hidden="true" />
                </Button>
              }
            />
          </View>
        </View>
        <View
          orientation="horizontal"
          align="center"
          width="auto"
          padding="none"
          gap="none"
        >
          <Dialog
            title="Log in"
            subtitle="This is a demo. Account access isn’t available."
            trigger={
              <Button
                size="sm"
                appearance="ghost"
                emphasis="secondary"
                nativeButton={false}
                render={<span />}
              >
                Log in
              </Button>
            }
            closeLabel="Done"
          />
          <Button size="sm" emphasis="primary">
            Subscribe
          </Button>
        </View>
      </View>
      <View
        padding="md"
        role="group"
        aria-label="Election 2028"
        border="block-end"
        className="election-masthead election-race-toolbar"
        size="lg"
        layout="grid"
        columns={["auto", "fill"]}
        orientation="horizontal"
        align="center"
        gap="none"
      >
        <View
          orientation="horizontal"
          align="center"
          width="auto"
          padding="none"
          gap="none"
        >
          <Text size="sm" className="election-kicker">
            Election 2028
          </Text>
        </View>
        <View
          orientation="horizontal"
          align="center"
          width="auto"
          padding="none"
          gap="none"
        >
          <Tabs
            aria-label="Election desk"
            items={electionDeskTabs}
            value="president"
            tabStyle="underline"
            size="lg"
            gap="xs"
            padding="none"
            scrollable
          />
        </View>
      </View>
    </>
  );
}

const states = getStateResults();
const totals = getNationalResults(states);

export default function ElectionNightExample() {
  return (
    <View
      className="example-app-root election-app"
      depth={0}
      scroll
      padding="none"
      gap="none"
      role="region"
      aria-label="Election Night"
    >
      <View align="center" gap="none">
        <View className="election-layout" padding="md" gap="3xl">
          <View gap="none">
            <ElectionMasthead />
          </View>
          <View
            orientation="horizontal"
            align="center"
            wrap
            padding="none"
            gap="3xl"
          >
            <Text
              className="election-editorial election-title"
              id="election-results"
              as="h1"
              size="3xl"
              tabIndex={-1}
            >
              US presidential election results
            </Text>
            <Badge size="sm" emphasis="secondary">
              No winner called
            </Badge>
            <View
              orientation="horizontal"
              flex="grow"
              width="auto"
              justify="end"
            >
              <Text
                fontFamily="mono"
                size="sm"
                emphasis="tertiary"
                wrap={false}
              >
                {electionSnapshot.time} ET
              </Text>
            </View>
          </View>
          <Separator />
          <ElectoralCount totals={totals} />
          <View
            className="election-workspace"
            padding="none"
            layout="grid"
            align="start"
          >
            <View className="election-main-column" padding="none">
              <ResultsMap states={states} />
              <News />
            </View>
            <View className="election-side-column" padding="none">
              <Forecast />
              <AllStatesPanel states={states} />
            </View>
          </View>
          <NewsSectionPreviews />
        </View>
      </View>
    </View>
  );
}
