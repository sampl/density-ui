import {
  Avatar,
  Button,
  Canvas,
  CanvasOverlay,
  Dialog,
  DropdownMenu,
  Legend,
  Progress,
  Separator,
  Slider,
  Stat,
  Table,
  Tabs,
  Text,
  ToggleGroup,
  Toolbar,
  View,
  type LegendItem,
} from "density-ui/react";
import { ChevronDown, Maximize, Minimize, Minus, Plus } from "lucide-react";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type Ref,
} from "react";
import { examplePortraits } from "../examplePortraits";
import {
  battlegrounds,
  candidates,
  getNationalResults,
  getStateResults,
  updates,
  votePercent,
  type Party,
  type Snapshot,
  type StateResult,
} from "./electionNightData";
import "./example-app-root.css";
import "./election-night.css";

const formatVotes = new Intl.NumberFormat("en-US");
const parties = ["democratic", "republican"] as const;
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
      className={`election-portrait ${party}`}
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
      padding={false}
      gap="sm"
    >
      <View
        className="election-count-header"
        layout="grid"
        padding={false}
        gap="md"
      >
        {parties.map((party) => (
          <View
            key={party}
            className={`election-ticket ${party}`}
            orientation="horizontal"
            align="center"
            padding={false}
            gap="md"
          >
            <CandidateAvatar party={party} />
            <View
              className="election-candidate-name"
              padding={false}
              gap="none"
            >
              <Text as="h2" className="election-editorial" size="3xl">
                {candidates[party].fullName}
              </Text>
              <Text size="xs" emphasis="ghost-secondary">
                {candidates[party].party}
              </Text>
            </View>
            <Stat
              className="election-called-stat"
              value={totals[party]}
              monospace
              size="3xl"
            />
          </View>
        ))}
        <View
          className="election-uncalled"
          align="center"
          padding={false}
          gap="none"
        >
          <Text size="xs" emphasis="ghost-secondary">
            Electoral votes
          </Text>
          <Text size="sm">
            <strong>{uncalled} uncalled</strong>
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
        className="election-count-labels"
        layout="grid"
        padding={false}
        gap="none"
      >
        <Text size="2xs" emphasis="ghost-tertiary">
          Called for Ward
        </Text>
        <Text size="2xs">
          <strong>270 to win</strong>
        </Text>
        <Text size="2xs" emphasis="ghost-tertiary">
          Called for Mercer
        </Text>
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
      <Text size="xs">{votePercent(votes, total)}</Text>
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
      votes: formatVotes.format(count),
      share: <VoteShare votes={count} total={state.votes} party={party} />,
    };
  });

  return (
    <View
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
        padding={false}
      >
        <Text as="h3" className="election-editorial" size="2xl">
          {state.name}
        </Text>
        <Text emphasis="ghost-secondary" size="xs">
          {state.electoral} EV
        </Text>
      </View>
      <Text className={state.leader ?? undefined} size="xs">
        <strong>{stateStatus(state)}</strong>
      </Text>
      <Table
        className="election-state-table"
        size="xs"
        cellPadding="sm"
        dividers
        columns={columns}
        rows={[
          ...rows,
          {
            candidate: (
              <Text size="xs" emphasis="ghost-secondary">
                Other
              </Text>
            ),
            votes: formatVotes.format(state.other),
            share: <VoteShare votes={state.other} total={state.votes} />,
          },
        ]}
      />
      <Text size="2xs" emphasis="ghost-secondary">
        {formatVotes.format(state.precinctsReporting)} of{" "}
        {formatVotes.format(state.precincts)} precincts reporting (
        {state.reporting}%)
      </Text>
      {state.called && (state.code === "ME" || state.code === "NE") && (
        <Text size="2xs" emphasis="ghost-secondary">
          {state.code === "ME"
            ? "Ward 3 EV · Mercer 1 EV"
            : "Mercer 4 EV · Ward 1 EV"}
        </Text>
      )}
    </View>
  );
}

const mapLegend: LegendItem[] = [
  { title: "Ward wins", color: "chart-1" },
  { title: "Ward leads", color: "chart-1" },
  { title: "Unreported", color: "neutral" },
  { title: "Mercer leads", color: "negative" },
  { title: "Mercer wins", color: "negative" },
];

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
  const [fullscreen, setFullscreen] = useState(false);
  const [expanded, setExpanded] = useState(false);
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

  useEffect(() => {
    const updateFullscreen = () =>
      setFullscreen(document.fullscreenElement === plotRef.current);
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () =>
      document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const collapse = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    document.addEventListener("keydown", collapse);
    return () => document.removeEventListener("keydown", collapse);
  }, [expanded]);

  const toggleFullscreen = async () => {
    const canvas = plotRef.current;
    if (!canvas) return;
    if (fullscreen) {
      await document.exitFullscreen();
    } else if (expanded) {
      setExpanded(false);
    } else if (canvas.requestFullscreen) {
      try {
        await canvas.requestFullscreen();
      } catch {
        setExpanded(true);
      }
    } else {
      setExpanded(true);
    }
  };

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

      card.style.left = `${placement.left}px`;
      card.style.top = `${placement.top}px`;
    };

    placeCard();
    const observer = new ResizeObserver(placeCard);
    observer.observe(plot);
    observer.observe(card);
    return () => observer.disconnect();
  }, [activeCode, activeX, activeY, viewBox, fullscreen, expanded]);

  return (
    <View
      className="election-map-panel"
      role="region"
      aria-label="State-by-state results"
      depth={1}
      border="border"
      padding={false}
      gap="none"
    >
      <View
        className="election-panel-heading"
        padding={false}
        orientation="horizontal"
        align="center"
        justify="between"
      >
        <View padding={false} gap="none">
          <Text as="h2" className="election-editorial" size="3xl">
            The electoral map
          </Text>
          <Text size="xs" emphasis="ghost-secondary">
            Statewide presidential returns
          </Text>
        </View>
        <Text
          className="election-map-hint"
          size="2xs"
          emphasis="ghost-secondary"
        >
          Select a state for details
        </Text>
      </View>
      <Canvas
        className={
          expanded
            ? "election-map-plot election-map-expanded"
            : "election-map-plot"
        }
        ref={plotRef}
        background={null}
        depth={1}
        overlays={
          <>
            <CanvasOverlay position="bottom-right" padding={false}>
              <View role="group" aria-label="Map zoom" padding={false} gap="xs">
                <Button
                  aria-label="Zoom in"
                  title="Zoom in"
                  emphasis="secondary"
                  size="sm"
                  square
                  disabled={zoomLevel === mapZoomLevels.length - 1}
                  onClick={() => adjustZoom(1)}
                >
                  <Plus size={15} aria-hidden="true" />
                </Button>
                <Button
                  aria-label="Zoom out"
                  title="Zoom out"
                  emphasis="secondary"
                  size="sm"
                  square
                  disabled={zoomLevel === 0}
                  onClick={() => adjustZoom(-1)}
                >
                  <Minus size={15} aria-hidden="true" />
                </Button>
              </View>
            </CanvasOverlay>
            <CanvasOverlay position="top-right" padding={false}>
              <Button
                aria-label={
                  fullscreen || expanded
                    ? "Exit fullscreen"
                    : "Expand map to fullscreen"
                }
                title={
                  fullscreen || expanded
                    ? "Exit fullscreen"
                    : "Expand map to fullscreen"
                }
                emphasis="ghost-primary"
                size="sm"
                square
                onClick={() => void toggleFullscreen()}
              >
                {fullscreen || expanded ? (
                  <Minimize size={15} aria-hidden="true" />
                ) : (
                  <Maximize size={15} aria-hidden="true" />
                )}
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
            const showLabel =
              battlegrounds.some(({ code }) => code === state.code) ||
              [
                "AK",
                "HI",
                "CA",
                "TX",
                "FL",
                "NY",
                "WA",
                "CO",
                "ME",
                "MN",
                "OH",
                "VA",
                "IL",
              ].includes(state.code);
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
                {showLabel && (
                  <text x={state.x} y={state.y} aria-hidden="true">
                    {state.code}
                  </text>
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

function BattlegroundPanel({ states }: { states: StateResult[] }) {
  const [showPolls, setShowPolls] = useState(false);
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const panelRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardId = useId();
  const activeCode = hovered ?? focused;
  const active = states.find((state) => state.code === activeCode);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const card = cardRef.current;
    const row = panel?.querySelector(
      `[data-battleground-code="${activeCode}"]`,
    );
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
      card.style.left = `${(x - bounds.left) / scale}px`;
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
      aria-label="Battleground states"
      depth={1}
      border="border"
      className="election-panel election-battleground-panel"
      padding={false}
      gap="none"
    >
      <View
        className="election-panel-heading"
        padding={false}
        orientation="horizontal"
        justify="between"
        align="center"
      >
        <Text as="h2" className="election-editorial" size="2xl">
          Battlegrounds
        </Text>
        <ToggleGroup
          aria-label="Battleground view"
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
      <table
        className="election-battleground-table"
        aria-label={
          showPolls ? "Pre-election polling averages" : "Battleground returns"
        }
      >
        <thead>
          <tr>
            <th scope="col">State</th>
            <th scope="col">{showPolls ? "Polling avg." : "Vote margin"}</th>
            <th scope="col">{showPolls ? "EV" : "Reporting"}</th>
          </tr>
        </thead>
        <tbody>
          {battlegrounds.map(({ code, pollingMargin }) => {
            const state = states.find((result) => result.code === code)!;
            const leader = showPolls
              ? pollingMargin > 0
                ? "democratic"
                : "republican"
              : state.leader;
            const margin = showPolls
              ? Math.abs(pollingMargin)
              : (Math.abs(state.ward - state.mercer) / state.votes) * 100;
            return (
              <tr
                key={code}
                tabIndex={0}
                data-battleground-code={code}
                aria-details={activeCode === code ? cardId : undefined}
                onMouseEnter={() => setHovered(code)}
                onMouseLeave={() => setHovered(undefined)}
                onFocus={() => setFocused(code)}
                onBlur={() => setFocused(undefined)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setHovered(undefined);
                    setFocused(undefined);
                  }
                }}
              >
                <th scope="row">
                  <Text size="xs">{state.name}</Text>
                  {!showPolls && (
                    <Text
                      className="election-elector-label"
                      size="2xs"
                      emphasis="ghost-tertiary"
                    >
                      {state.electoral} EV
                    </Text>
                  )}
                </th>
                <td className={leader ?? undefined}>
                  <Text size="xs">
                    {leader
                      ? `${candidates[leader].surname} +${margin.toFixed(1)}`
                      : "—"}
                  </Text>
                </td>
                <td>
                  {showPolls ? (
                    <Text size="xs" emphasis="ghost-secondary">
                      {state.electoral}
                    </Text>
                  ) : (
                    <View
                      className="election-reporting"
                      orientation="horizontal"
                      align="center"
                      justify="end"
                      gap="xs"
                      padding={false}
                    >
                      <Progress
                        className="election-reporting-bar"
                        size="2xs"
                        emphasis="primary"
                        value={state.reporting}
                        aria-label={`${state.name} precincts reporting`}
                      />
                      <Text size="xs" emphasis="ghost-secondary">
                        {state.reporting}%
                      </Text>
                    </View>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Text
        className="election-panel-foot"
        size="2xs"
        emphasis="ghost-secondary"
      >
        {showPolls
          ? "Final pre-election averages · margin in percentage points"
          : "Uncalled races · reporting reflects precincts"}
      </Text>
      {active && <StateCard state={active} cardRef={cardRef} id={cardId} />}
    </View>
  );
}

function Forecast({ snapshot }: { snapshot: Snapshot }) {
  const chance = updates[snapshot].wardChance;
  return (
    <View
      className="election-forecast election-panel"
      role="region"
      aria-label="Chance of winning"
      depth={1}
      border="border"
      padding={false}
      gap="none"
    >
      <View
        className="election-panel-heading"
        orientation="horizontal"
        align="center"
        justify="between"
        padding={false}
      >
        <Text as="h2" className="election-editorial" size="2xl">
          Chance of winning
        </Text>
        <Text size="2xs" className="election-kicker" emphasis="ghost-secondary">
          Forecast
        </Text>
      </View>
      <View className="election-forecast-body" padding={false} gap="xs">
        <View
          orientation="horizontal"
          justify="between"
          align="center"
          padding={false}
        >
          <Text size="xs" className="democratic">
            Ward <strong>{chance}%</strong>
          </Text>
          <Text size="xs" className="republican">
            Mercer <strong>{100 - chance}%</strong>
          </Text>
        </View>
        <svg
          className="election-odds"
          viewBox="0 0 100 7"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect className="election-meter-rep" width="100" height="7" />
          <rect className="election-meter-dem" width={chance} height="7" />
        </svg>
        <Text size="2xs" emphasis="ghost-secondary">
          Model estimate based on returns and pre-election polls.
        </Text>
      </View>
    </View>
  );
}

function PopularVote({
  totals,
}: {
  totals: ReturnType<typeof getNationalResults>;
}) {
  return (
    <View
      className="election-panel"
      role="region"
      aria-label="National popular vote"
      depth={1}
      border="border"
      padding={false}
      gap="none"
    >
      <View
        className="election-panel-heading"
        orientation="horizontal"
        align="center"
        justify="between"
        padding={false}
      >
        <Text as="h2" className="election-editorial" size="2xl">
          Popular vote
        </Text>
        <Text size="2xs" emphasis="ghost-secondary">
          {formatVotes.format(totals.votes)} counted
        </Text>
      </View>
      <View
        className="election-popular-grid"
        padding={false}
        layout="grid"
        gap="md"
      >
        {parties.map((party) => {
          const votes = party === "democratic" ? totals.ward : totals.mercer;
          return (
            <View className={party} key={party} padding={false} gap="none">
              <Text size="xs">{candidates[party].surname}</Text>
              <Stat value={votePercent(votes, totals.votes)} size="3xl" />
              <Text size="2xs" emphasis="ghost-secondary">
                {formatVotes.format(votes)} votes
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function News({ snapshot }: { snapshot: Snapshot }) {
  return (
    <View
      className="election-panel"
      role="region"
      aria-label="Election desk updates"
      depth={1}
      border="border"
      padding={false}
      gap="none"
    >
      <View
        className="election-panel-heading"
        orientation="horizontal"
        align="center"
        justify="between"
        padding={false}
      >
        <Text as="h2" className="election-editorial" size="2xl">
          From the election desk
        </Text>
      </View>
      <View className="election-news" padding={false} gap="none">
        {updates[snapshot].news.map((item) => (
          <View
            className="election-news-item"
            key={item.time}
            role="article"
            padding={false}
            layout="grid"
            gap="md"
          >
            <Text
              className="election-kicker"
              size="2xs"
              emphasis="ghost-secondary"
            >
              {item.time}
            </Text>
            <View padding={false} gap="none">
              <Text as="h3" size="sm" title>
                {item.title}
              </Text>
              <Text size="xs" emphasis="ghost-secondary">
                {item.description}
              </Text>
            </View>
          </View>
        ))}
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
    id: "ledger-opinion",
    label: "Opinion",
    headline: "What a neighborhood library can do for a city",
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
        <Text size="xs" emphasis="ghost-secondary">
          Fictional headline from The Daily Ledger.
        </Text>
        <Text size="sm">
          <a href="#election-results">Back to election results</a>
        </Text>
      </View>
    ));
}

function ElectionMasthead({
  snapshot,
  onUpdate,
}: {
  snapshot: Snapshot;
  onUpdate: (snapshot: Snapshot) => void;
}) {
  const sliderLabelId = useId();

  return (
    <>
      <Toolbar
        role="group"
        aria-label="The Daily Ledger"
        className="election-masthead election-news-toolbar"
        padding={false}
        childrenStart={
          <Text className="election-wordmark" size="3xl">
            The Daily Ledger
          </Text>
        }
        childrenMiddle={
          <View
            className="election-news-categories"
            role="group"
            aria-label="News sections"
            orientation="horizontal"
            gap="lg"
            padding={false}
          >
            {newsCategories
              .filter(({ overflow }) => !overflow)
              .map(({ id, label }) => (
                <Text key={id} size="sm" emphasis="ghost-secondary">
                  <a href={`#${id}`}>{label}</a>
                </Text>
              ))}
            <DropdownMenu
              size="sm"
              items={newsCategories
                .filter(({ overflow }) => overflow)
                .map(({ id, label }) => ({
                  id,
                  label,
                  type: "link",
                  href: `#${id}`,
                }))}
              trigger={
                <Button size="sm" emphasis="ghost-secondary" padding={false}>
                  More <ChevronDown size={13} aria-hidden="true" />
                </Button>
              }
            />
          </View>
        }
        childrenEnd={
          <>
            <Dialog
              title="Log in"
              subtitle="This is a demo. Account access isn’t available."
              trigger={
                <Button
                  size="sm"
                  emphasis="ghost-secondary"
                  nativeButton={false}
                  render={<span />}
                >
                  Log in
                </Button>
              }
              closeLabel="Done"
            />
            <Dialog
              title="Subscribe"
              subtitle="This is a demo. No subscription will be started."
              trigger={
                <Button
                  size="sm"
                  emphasis="primary"
                  nativeButton={false}
                  render={<span />}
                >
                  Subscribe
                </Button>
              }
              closeLabel="Done"
            />
          </>
        }
      />
      <Toolbar
        role="group"
        aria-label="Election 2028"
        className="election-masthead election-race-toolbar"
        size="lg"
        childrenStart={
          <Text size="sm" className="election-kicker">
            Election 2028
          </Text>
        }
        childrenMiddle={
          <Tabs
            aria-label="Election desk"
            className="election-desk-tabs"
            items={electionDeskTabs}
            value="president"
            tabStyle="underline"
            size="xl"
            gap="xs"
            padding={false}
            scrollable
          />
        }
        childrenEnd={
          <>
            <Text className="election-clock" size="sm" aria-live="polite">
              As of {updates[snapshot].time} ET
            </Text>
            <span id={sliderLabelId} hidden>
              Election update
            </span>
            <Slider
              aria-labelledby={sliderLabelId}
              className="election-replay-slider"
              size="xs"
              min={0}
              max={updates.length - 1}
              step={1}
              value={snapshot}
              onValueChange={(value) => onUpdate(value as Snapshot)}
            />
          </>
        }
      />
    </>
  );
}

export default function ElectionNightExample() {
  const [snapshot, setSnapshot] = useState<Snapshot>(1);
  const states = getStateResults(snapshot);
  const totals = getNationalResults(states);

  return (
    <View
      className="example-app-root election-app"
      depth={0}
      scroll
      padding={false}
      gap="none"
      role="region"
      aria-label="Election Night"
    >
      <View className="election-layout" padding={false} gap="none">
        <ElectionMasthead snapshot={snapshot} onUpdate={setSnapshot} />
        <Text
          className="election-editorial election-title"
          id="election-results"
          as="h1"
          size="3xl"
          tabIndex={-1}
        >
          US presidential election results
        </Text>
        <Separator />
        <ElectoralCount totals={totals} />
        <View
          className="election-summary"
          orientation="horizontal"
          align="center"
          wrap
          padding={false}
          gap="sm"
        >
          <Text size="xs">
            <strong>No winner called</strong>
          </Text>
          <Text size="xs" emphasis="ghost-secondary">
            {totals.called} of 51 races called
          </Text>
          <Text size="xs" emphasis="ghost-secondary">
            7 battlegrounds to watch
          </Text>
        </View>
        <View
          className="election-workspace"
          padding={false}
          layout="grid"
          gap="md"
        >
          <View className="election-main-column" padding={false} gap="md">
            <ResultsMap states={states} />
            <News snapshot={snapshot} />
          </View>
          <View className="election-side-column" padding={false} gap="md">
            <Forecast snapshot={snapshot} />
            <BattlegroundPanel states={states} />
            <PopularVote totals={totals} />
          </View>
        </View>
        <NewsSectionPreviews />
      </View>
    </View>
  );
}
