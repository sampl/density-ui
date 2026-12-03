// cspell:ignore ProtoLang accorgersi svolta prenotare comunque allora magari riuscire consiglio tranquillo spesso scegliere quartiere imperfetto condizionale congiuntivo buongiorno vorrei biglietto treno piacere parlare ordinare caffè Treccani RaiPlay presente passato prossimo futuro favore cosa piace ascolta ripeti andavo ogni andata ritorno bene grazie raccontami giornata piace Italiano CEFR
import {
  Avatar,
  Badge,
  Button,
  ChatInput,
  Heatmap,
  Input,
  Legend,
  LineChart,
  MeterLinear,
  Navigation,
  Pagination,
  Select,
  type MeterItem,
  Stat,
  Table,
  Text,
  View,
  Window,
} from "density-ui/react";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  Clock3,
  Flame,
  Layers3,
  LayoutDashboard,
  MessageSquare,
  Mic,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  Tv,
  UsersRound,
} from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from "react";
import raiLogo from "./assets/rai.svg?url";
import youtubeLogo from "./assets/youtube.svg?url";
import { examplePortraits } from "../../examplePortraits";
import "../example-app-root.css";
import "./protolang.css";

const studyTools = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "flashcards", label: "Flashcards", icon: Layers3 },
  { id: "voice", label: "Voice chat", icon: Mic },
  { id: "text", label: "Text chat", icon: MessageSquare },
  { id: "meetups", label: "Live meetups", icon: UsersRound },
  { id: "reference", label: "Dictionaries", icon: BookOpen },
  { id: "media", label: "Media", icon: Tv },
] as const;

const courseLevel = "B1";
const revealInStudyPane = { block: "nearest", container: "nearest" } as const;

const ratingHistory = [1248, 1251, 1261, 1256, 1264, 1264, 1274, 1284];
const languageRating =
  ratingHistory[ratingHistory.length - 1].toLocaleString("en-US");

const vocabulary = [
  {
    word: "accorgersi",
    meaning: "to notice",
    type: "verb",
    score: 64,
    trend: [29, 42, 34, 52, 48, 64],
  },
  {
    word: "la svolta",
    meaning: "turning point",
    type: "noun",
    score: 77,
    trend: [43, 40, 58, 65, 68, 77],
  },
  {
    word: "prenotare",
    meaning: "to book",
    type: "verb",
    score: 91,
    trend: [60, 71, 69, 83, 87, 91],
  },
  {
    word: "comunque",
    meaning: "anyway",
    type: "adverb",
    score: 52,
    trend: [70, 66, 67, 60, 63, 52],
  },
  {
    word: "magari",
    meaning: "maybe / if only",
    type: "adverb",
    score: 73,
    trend: [41, 48, 45, 59, 57, 73],
  },
  {
    word: "allora",
    meaning: "so / then",
    type: "adverb",
    score: 86,
    trend: [55, 62, 66, 72, 70, 86],
  },
  {
    word: "riuscire",
    meaning: "to manage to",
    type: "verb",
    score: 68,
    trend: [37, 45, 54, 49, 60, 68],
  },
  {
    word: "il consiglio",
    meaning: "piece of advice",
    type: "noun",
    score: 80,
    trend: [51, 56, 64, 68, 74, 80],
  },
  {
    word: "tranquillo",
    meaning: "calm",
    type: "adjective",
    score: 75,
    trend: [43, 55, 51, 66, 71, 75],
  },
  {
    word: "spesso",
    meaning: "often",
    type: "adverb",
    score: 88,
    trend: [61, 66, 71, 78, 82, 88],
  },
  {
    word: "scegliere",
    meaning: "to choose",
    type: "verb",
    score: 62,
    trend: [72, 73, 67, 68, 59, 62],
  },
  {
    word: "il quartiere",
    meaning: "neighborhood",
    type: "noun",
    score: 84,
    trend: [48, 59, 64, 74, 70, 84],
  },
];
type VocabularyWord = (typeof vocabulary)[number];
const vocabularyPageSize = 6;

const vocabularyColumns = [
  { key: "word", label: "Word" },
  { key: "meaning", label: "Meaning" },
  { key: "type", label: "Part of speech" },
  { key: "mastery", label: "Mastery" },
  { key: "trend", label: "Trend" },
  { key: "practice", label: "Practice" },
].map(({ key, label }) => ({
  key,
  header: (
    <Text size="2xs" emphasis="tertiary" wrap={key === "type"}>
      {label}
    </Text>
  ),
}));

const dueCards = vocabulary.slice(0, 3);

const studyWeeks = [
  [0, 1, 0, 2, 1, 0, 3],
  [1, 2, 0, 1, 2, 3, 0],
  [0, 2, 1, 3, 2, 0, 1],
  [2, 3, 0, 2, 1, 1, 2],
  [3, 1, 1, 0, 2, 3, 1],
  [2, 1, 3, 2, 0, 2, 1],
  [1, 0, 2, 2, 3, 1, 2],
  [3, 2, 1, 2, 0, 1, 3],
  [0, 2, 1, 3, 1, 2, 0],
  [1, 2, 0, 3, 4, 1, 2],
  [2, 1, 3, 2, 4, 2, 3],
  [0, 2, 2, 4, 3, 2, 3],
  [2, 4, 1, 3, 2, 4],
];

const studyHistory = studyWeeks.flatMap((week, column) =>
  week.map((value, row) => ({
    row,
    column,
    value,
    label: `Week ${column + 1}, day ${row + 1}`,
  })),
);

const skills = [
  { label: "Reading", value: 78, color: "chart-1" },
  { label: "Listening", value: 69, color: "chart-2" },
  { label: "Writing", value: 61, color: "chart-3" },
  { label: "Speaking", value: 54, color: "chart-4" },
] satisfies MeterItem[];

const combinedSkillScore = skills.reduce((sum, skill) => sum + skill.value, 0);

const tenses = [
  { label: "Presente", score: 92 },
  { label: "Passato prossimo", score: 81 },
  { label: "Imperfetto", score: 67 },
  { label: "Futuro semplice", score: 63 },
  { label: "Condizionale", score: 48 },
  { label: "Congiuntivo", score: 32 },
];

const links = {
  dictionary: {
    label: "Dictionary",
    detail: "Treccani",
    href: "https://www.treccani.it/vocabolario/",
  },
  news: {
    label: "Read the news",
    detail: "Rai News",
    href: "https://www.rainews.it/",
  },
  tv: {
    label: "Watch Italian live news",
    detail: "Rai News 24 on RaiPlay",
    href: "https://www.raiplay.it/dirette/rainews24",
    logo: raiLogo,
  },
  youtube: {
    label: "Watch Italian YouTube",
    detail: "Easy Italian",
    href: "https://www.youtube.com/channel/UChpDG_WQkf_2tgLUr9xTR0g",
    logo: youtubeLogo,
  },
};

const activities = {
  voice: {
    title: "Voice chat",
    tag: "Speaking · A2",
    prompt: "Ordinare un caffè",
    context:
      "Order a coffee and ask how much it costs. Try saying the sample line at your own pace.",
    sample: "Buongiorno, vorrei un caffè, per favore.",
    answer: "Good morning, I’d like a coffee, please.",
  },
  text: {
    title: "Text chat",
    tag: "Writing · A2",
    prompt: "Un biglietto del treno",
    context: "You’re at the station in Florence. Ask for one ticket to Rome.",
    sample: "Vorrei un biglietto per Roma, per favore.",
    answer: "I’d like a ticket to Rome, please.",
  },
  meetups: {
    title: "Live meetups",
    tag: "Sample event",
    prompt: "Italian conversation table",
    context: "Saturday at 11:00 AM ET · 30 minutes · A2–B1",
    sample: "Di cosa ti piace parlare?",
    answer: "What do you like talking about?",
  },
  mistakes: {
    title: "Recent mistakes",
    tag: "Grammar · B1",
    prompt: "Imperfetto or passato prossimo?",
    context: "Choose the form that describes a repeated action in the past.",
    sample: "Da piccolo, andavo al mare ogni estate.",
    answer: "Use the imperfetto for recurring past actions.",
  },
};

type Activity = keyof typeof activities;

function PanelTitle({ title, detail }: { title: string; detail?: ReactNode }) {
  return (
    <View
      align="center"
      orientation="horizontal"
      justify="between"
      padding="none"
      className="protolang-panel-title"
    >
      <Text as="h2" title size="sm">
        {title}
      </Text>
      {detail}
    </View>
  );
}

function StudyHistory() {
  return (
    <View
      padding="md"
      role="region"
      aria-label="Study history"
      align="center"
      radius="sm"
      border={["block-start", "block-end", "inline-start", "inline-end"]}
      depth={0}
      gap="sm"
    >
      <PanelTitle title="Study history" />
      <Heatmap
        aria-label="Study frequency over 90 days"
        data={studyHistory}
        height={120}
        maxValue={4}
        padding="none"
        size="sm"
      />
      <View
        className="protolang-study-months"
        orientation="horizontal"
        justify="between"
        padding="none"
      >
        <Text size="2xs" emphasis="tertiary">
          Aug
        </Text>
        <Text size="2xs" emphasis="tertiary">
          Sep
        </Text>
        <Text size="2xs" emphasis="tertiary">
          Oct
        </Text>
        <Text size="2xs" emphasis="tertiary">
          Nov
        </Text>
      </View>
    </View>
  );
}

function VocabularyPanel({
  onPractice,
}: {
  onPractice: (word: VocabularyWord) => void;
}) {
  const [page, setPage] = useState(1);
  const pageStart = (page - 1) * vocabularyPageSize;
  const visibleEntries = vocabulary.slice(
    pageStart,
    pageStart + vocabularyPageSize,
  );

  return (
    <View
      padding="md"
      role="region"
      aria-label="Recent vocabulary"
      radius="sm"
      border={["block-start", "block-end", "inline-start", "inline-end"]}
      depth={0}
      gap="sm"
    >
      <PanelTitle
        title="Recent vocabulary"
        detail={
          <Text size="2xs" emphasis="tertiary">
            Last 7 days
          </Text>
        }
      />
      <Table
        className="protolang-vocab-table"
        columns={vocabularyColumns}
        dividers
        padding="sm"
        size="xs"
        rows={visibleEntries.map((entry) => {
          const { word, meaning, type, score, trend } = entry;
          return {
            word: (
              <Text lang="it" title size="xs">
                {word}
              </Text>
            ),
            meaning: (
              <Text size="xs" emphasis="secondary">
                {meaning}
              </Text>
            ),
            type: (
              <Text size="xs" emphasis="secondary">
                {type}
              </Text>
            ),
            mastery: <Stat value={score} unit="%" size="xs" monospace />,
            trend: (
              <View padding="none" className="protolang-spark">
                <LineChart
                  aria-label={`${word} mastery trend`}
                  color={trend[0] > score ? "negative" : "chart-3"}
                  data={trend.map((y, x) => ({ x, y }))}
                  padding="none"
                  spark
                  yDomain="data"
                />
              </View>
            ),
            practice: (
              <Button
                size="xs"
                emphasis="secondary"
                aria-label={`Practice ${word}`}
                onClick={() => onPractice(entry)}
              >
                Practice
              </Button>
            ),
          };
        })}
      />
      <Pagination
        page={page}
        totalPages={Math.ceil(vocabulary.length / vocabularyPageSize)}
        onPageChange={setPage}
        size="xs"
      />
    </View>
  );
}

function SkillsPanel() {
  return (
    <View
      padding="md"
      role="region"
      aria-label="Skill balance"
      radius="sm"
      border={["block-start", "block-end", "inline-start", "inline-end"]}
      depth={0}
      gap="sm"
    >
      <PanelTitle title="Skill balance" />
      <MeterLinear
        aria-label="Share of combined skill scores"
        items={skills}
        max={combinedSkillScore}
        size="sm"
        valueText={skills
          .map(({ label, value }) => `${label} ${value}%`)
          .join(", ")}
      />
      <Legend
        aria-label="Skill scores"
        size="sm"
        items={skills.map(({ label, value, color }) => ({
          color,
          title: label,
          subtitle: `${value}%`,
        }))}
      />
    </View>
  );
}

function TensesPanel() {
  return (
    <View
      padding="md"
      role="region"
      aria-label="Verb tenses"
      radius="sm"
      border={["block-start", "block-end", "inline-start", "inline-end"]}
      depth={0}
      gap="sm"
    >
      <PanelTitle title="Verb tenses" />
      {tenses.map(({ label, score }) => (
        <View
          key={label}
          className="protolang-tense-row"
          layout="grid"
          align="center"
          padding="none"
          gap="xs"
        >
          <Text lang="it" size="xs" emphasis="secondary">
            {label}
          </Text>
          <MeterLinear
            aria-label={label}
            color={score >= 60 ? "chart-3" : "chart-4"}
            max={100}
            value={score}
            size="2xs"
          />
          <Stat value={score} unit="%" size="xs" monospace />
        </View>
      ))}
    </View>
  );
}

function QuickReview({
  reviewRef,
  queue,
  revealed,
  onReveal,
  onReview,
  onReset,
}: {
  reviewRef: Ref<HTMLDivElement>;
  queue: VocabularyWord[];
  revealed: boolean;
  onReveal: () => void;
  onReview: (known: boolean) => void;
  onReset: () => void;
}) {
  const word = queue[0];

  return (
    <View
      padding="md"
      ref={reviewRef}
      tabIndex={-1}
      role="region"
      aria-label="Quick review"
      radius="sm"
      border={["block-start", "block-end", "inline-start", "inline-end"]}
      depth={0}
      gap="sm"
    >
      <PanelTitle
        title="Quick review"
        detail={
          <Badge size="2xs" appearance="outline" emphasis="primary">
            {queue.length} due
          </Badge>
        }
      />
      <View
        padding="md"
        depth={-1}
        radius="sm"
        className="protolang-review-card"
        align="center"
        justify="center"
        gap="xs"
        aria-live="polite"
      >
        <Text
          size="2xs"
          emphasis="tertiary"
          fontFamily="mono"
          className="protolang-kicker"
        >
          {word ? "Italian → English" : "Flashcards"}
        </Text>
        {word ? (
          <>
            <Text lang="it" size="lg" title>
              {word.word}
            </Text>
            <Text size="xs" emphasis="secondary">
              {revealed ? word.meaning : word.type}
            </Text>
          </>
        ) : (
          <Text size="lg" title>
            Review complete
          </Text>
        )}
      </View>
      {word ? (
        revealed ? (
          <View layout="grid" columns={2} gap="xs" padding="none">
            <Button
              size="sm"
              appearance="outline"
              emphasis="primary"
              onClick={() => onReview(false)}
            >
              Again
            </Button>
            <Button size="sm" emphasis="primary" onClick={() => onReview(true)}>
              Got it
            </Button>
          </View>
        ) : (
          <Button size="sm" emphasis="primary" onClick={onReveal}>
            Reveal answer
          </Button>
        )
      ) : (
        <Button
          size="sm"
          appearance="outline"
          emphasis="primary"
          onClick={onReset}
        >
          Review again
        </Button>
      )}
    </View>
  );
}

const practiceLanguages = {
  it: {
    greeting: "Ciao! Come va?",
    messageLabel: "Message in Italian",
    replies: [
      "Bene, grazie! E tu?",
      "Raccontami della tua giornata.",
      "Che cosa ti piace fare?",
    ],
  },
  en: {
    greeting: "Hi! How are you?",
    messageLabel: "Message in English",
    replies: [
      "I’m well, thanks! And you?",
      "Tell me about your day.",
      "What do you like to do?",
    ],
  },
};

type PracticeLanguage = keyof typeof practiceLanguages;

function QuickChat() {
  const languageLabelId = useId();
  const composer = useRef<HTMLTextAreaElement>(null);
  const [language, setLanguage] = useState<PracticeLanguage>("it");
  const [message, setMessage] = useState("");
  const [voicePreview, setVoicePreview] = useState(false);
  const [turn, setTurn] = useState<{
    language: PracticeLanguage;
    message: string;
    replyIndex: number;
  }>();
  const practice = practiceLanguages[language];

  return (
    <View
      padding="md"
      role="region"
      aria-label="Practice chat"
      radius="sm"
      border={["block-start", "block-end", "inline-start", "inline-end"]}
      depth={0}
      gap="sm"
    >
      <PanelTitle title="Practice chat" />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const submitted = message.trim();
          if (!submitted) return;
          setTurn((lastTurn) => ({
            language,
            message: submitted,
            replyIndex:
              lastTurn?.language === language
                ? (lastTurn.replyIndex + 1) % practice.replies.length
                : 0,
          }));
          setVoicePreview(false);
          setMessage("");
        }}
      >
        <View layout="grid">
          {turn && (
            <View
              padding="md"
              depth={-1}
              gap="xs"
              aria-live="polite"
              className="protolang-chat-exchange"
            >
              <Text lang={turn.language} size="xs" emphasis="secondary">
                {turn.message}
              </Text>
              <Text lang={turn.language} size="sm" title>
                {practiceLanguages[turn.language].replies[turn.replyIndex]}
              </Text>
            </View>
          )}
          {voicePreview && (
            <View padding="md" role="status" depth={-1} gap="xs">
              <Text size="xs" emphasis="secondary">
                Voice chat preview
              </Text>
              <Text lang={language} size="sm" title>
                {practice.replies[0]}
              </Text>
            </View>
          )}
          <ChatInput
            ref={composer}
            aria-label={practice.messageLabel}
            lang={language}
            size="sm"
            emphasis="secondary"
            submitEmphasis="primary"
            placeholder={practice.greeting}
            value={message}
            maxLength={240}
            onChange={(event) => setMessage(event.target.value)}
            childrenStart={
              <>
                <Text id={languageLabelId} hidden>
                  Practice language
                </Text>
                <Select
                  aria-labelledby={languageLabelId}
                  appearance="ghost"
                  emphasis="tertiary"
                  size="sm"
                  value={language}
                  items={[
                    { value: "it", title: <Text lang="it">Italiano</Text> },
                    { value: "en", title: "English" },
                  ]}
                  onValueChange={(value) => {
                    if (value === "it" || value === "en") setLanguage(value);
                  }}
                />
              </>
            }
            childrenEnd={
              <View orientation="horizontal" gap="xs" padding="none">
                <Button
                  type="button"
                  aria-label="Preview voice chat"
                  aria-pressed={voicePreview}
                  selected={voicePreview}
                  appearance="ghost"
                  emphasis="primary"
                  radius="full"
                  size="sm"
                  square
                  onClick={() => setVoicePreview((visible) => !visible)}
                >
                  <AudioLines aria-hidden="true" size={16} strokeWidth={1.75} />
                </Button>
                <Button
                  type="button"
                  aria-label="Try voice input"
                  appearance="ghost"
                  emphasis="primary"
                  radius="full"
                  size="sm"
                  square
                  onClick={() => {
                    setMessage((draft) => draft || practice.greeting);
                    composer.current?.focus();
                  }}
                >
                  <Mic aria-hidden="true" size={16} strokeWidth={1.75} />
                </Button>
              </View>
            }
          />
        </View>
      </form>
    </View>
  );
}

function ResourceLink({
  resource,
}: {
  resource: (typeof links)[keyof typeof links];
}) {
  return (
    <a
      href={resource.href}
      target="_blank"
      rel="noreferrer"
      className="protolang-link"
    >
      <View orientation="horizontal" gap="sm" align="center" padding="sm">
        {"logo" in resource && (
          <img className="protolang-resource-logo" src={resource.logo} alt="" />
        )}
        <View gap="none" padding="none" flex="grow" width="auto">
          <Text size="xs" title>
            {resource.label}
          </Text>
          <Text size="2xs" emphasis="tertiary">
            {resource.detail}
          </Text>
        </View>
        <ArrowUpRight aria-hidden="true" />
      </View>
    </a>
  );
}

function TextChatPractice() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const submitted = message.trim();
        if (!submitted) return;
        setReply(submitted);
        setMessage("");
      }}
    >
      <View layout="grid">
        {reply && (
          <View padding="md" depth={-1} gap="xs" aria-live="polite">
            <Text lang="it" size="xs" emphasis="secondary">
              {reply}
            </Text>
            <Text lang="it" size="sm" title>
              Solo andata o andata e ritorno?
            </Text>
            <Text size="xs" emphasis="secondary">
              One way or round trip?
            </Text>
          </View>
        )}
        <View
          className="protolang-chat-input"
          orientation="horizontal"
          gap="xs"
          padding="none"
        >
          <Input
            size="sm"
            aria-label="Reply in Italian"
            placeholder="Reply in Italian"
            lang="it"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <Button
            size="sm"
            type="submit"
            emphasis="primary"
            disabled={!message.trim()}
            aria-label="Send reply"
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </View>
      </View>
    </form>
  );
}

function ActivityPanel({
  activity,
  onBack,
}: {
  activity: Activity;
  onBack: () => void;
}) {
  const entry = activities[activity];
  const [showSample, setShowSample] = useState(false);

  return (
    <View
      padding="md"
      role="region"
      aria-label={entry.title}
      radius="sm"
      border={["block-start", "block-end", "inline-start", "inline-end"]}
      depth={0}
      gap="sm"
    >
      <PanelTitle
        title={entry.title}
        detail={
          <Button
            size="2xs"
            appearance="ghost"
            emphasis="secondary"
            onClick={onBack}
          >
            Back
          </Button>
        }
      />
      <Badge size="2xs" appearance="outline" emphasis="primary">
        {entry.tag}
      </Badge>
      <Text
        lang={activity === "voice" || activity === "text" ? "it" : undefined}
        size="md"
        title
      >
        {entry.prompt}
      </Text>
      <Text size="xs" emphasis="secondary">
        {entry.context}
      </Text>
      {activity === "text" && <TextChatPractice />}
      {showSample ? (
        <View padding="md" depth={-1} gap="xs" aria-live="polite">
          <Text lang="it" size="sm" title>
            {entry.sample}
          </Text>
          <Text size="xs" emphasis="secondary">
            {entry.answer}
          </Text>
        </View>
      ) : (
        <Button
          size="sm"
          appearance="outline"
          emphasis="primary"
          onClick={() => setShowSample(true)}
        >
          Show example
        </Button>
      )}
    </View>
  );
}

export default function ProtoLangExample() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [queue, setQueue] = useState(dueCards);
  const [revealed, setRevealed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const quickReview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activity) stage.current?.scrollIntoView?.(revealInStudyPane);
  }, [activity]);

  function practiceWord(entry: VocabularyWord) {
    setQueue((currentQueue) => [
      entry,
      ...currentQueue.filter((queued) => queued.word !== entry.word),
    ]);
    setRevealed(false);
    quickReview.current?.scrollIntoView?.(revealInStudyPane);
    quickReview.current?.focus({ preventScroll: true });
  }

  function reviewCard(known: boolean) {
    setQueue(([current, ...remaining]) =>
      current && !known ? [...remaining, current] : remaining,
    );
    setRevealed(false);
  }

  return (
    <Window
      className="example-app-root protolang"
      aria-label="Protolang workspace"
      depth={0}
      padding="none"
      header={
        <View
          padding="md"
          role="banner"
          aria-label="Protolang header"
          className="protolang-titlebar"
          orientation="horizontal"
          align="center"
          justify="between"
          border="block-end"
          gap="xl"
        >
          <Text title>Protolang</Text>
          <View
            className="protolang-toolbar-status"
            orientation="horizontal"
            align="center"
            justify="end"
            padding="none"
            gap="sm"
            wrap
          >
            <View
              flex="fixed"
              width="auto"
              orientation="horizontal"
              align="center"
              padding="none"
              gap="xs"
            >
              <Flame className="protolang-flame" aria-hidden="true" size={14} />
              <Stat value="12" unit="day streak" size="xs" monospace />
            </View>
            <Stat label="Elo" value={languageRating} size="xs" monospace />
            <Badge
              size="xs"
              appearance="outline"
              emphasis="primary"
              title="Current CEFR level"
            >
              {courseLevel}
            </Badge>
            <View
              flex="fixed"
              width="auto"
              orientation="horizontal"
              align="center"
              padding="none"
              gap="xs"
            >
              <Button
                aria-label="Italian"
                size="xs"
                emphasis="secondary"
                square
              >
                <svg
                  className="protolang-flag"
                  viewBox="0 0 24 16"
                  aria-hidden="true"
                >
                  <path
                    fill="var(--dn-color-chart-positive)"
                    d="M0 0h8v16H0z"
                  />
                  <path fill="#fff" d="M8 0h8v16H8z" />
                  <path
                    fill="var(--dn-color-chart-negative)"
                    d="M16 0h8v16h-8z"
                  />
                </svg>
              </Button>
              <Avatar
                alt="Alex Morgan"
                fallback="AM"
                src={examplePortraits[12].src}
                size="xs"
              />
            </View>
          </View>
        </View>
      }
    >
      <View
        flex="fill"
        className="protolang-workspace"
        rows={["fill"]}
        layout="grid"
        padding="none"
        gap="none"
      >
        <View
          padding="md"
          justify="between"
          border="inline-end"
          className="protolang-sidebar"
          depth={0}
          gap="sm"
          overflow="auto"
        >
          <View padding="none" gap="sm" flex="fixed">
            <Navigation
              aria-label="Study tools"
              className="protolang-tools-navigation"
              activeId="overview"
              orientation="vertical"
              size="sm"
              gap="sm"
              items={studyTools.map(({ id, label, icon: Icon }) => ({
                id,
                label,
                childrenStart: (
                  <Icon aria-hidden="true" size={14} strokeWidth={1.75} />
                ),
                childrenEnd:
                  id === "flashcards" ? (
                    <Text size="2xs" emphasis="tertiary" aria-hidden="true">
                      {queue.length}
                    </Text>
                  ) : undefined,
              }))}
            />
          </View>
          <View
            border="block-start"
            className="protolang-sidebar-footer"
            padding="sm"
            gap="xs"
          >
            <Text
              size="2xs"
              emphasis="tertiary"
              fontFamily="mono"
              className="protolang-kicker"
            >
              Weekly goal
            </Text>
            <MeterLinear
              aria-label="Weekly goal"
              color="chart-3"
              max={5}
              value={4}
              size="xs"
              segments={5}
            />
            <Text size="2xs" emphasis="secondary">
              4 of 5 study sessions
            </Text>
          </View>
        </View>

        <View
          className="protolang-main"
          role="main"
          aria-label="Study content"
          depth={-1}
          padding="none"
          gap="none"
          scroll
        >
          <View padding="md" className="protolang-content" gap="xl">
            <View
              className="protolang-intro"
              columns={["fill", "auto"]}
              role="region"
              aria-label="Study overview"
              layout="grid"
              align="center"
              padding="none"
              gap="md"
            >
              <View gap="xs" padding="none">
                <Text as="h1" title size="xl" lang="it">
                  Ciao, Alex!
                </Text>
                <Text size="xs" emphasis="secondary">
                  Keep the conversation going.
                </Text>
              </View>
              <Button
                className="protolang-resume"
                size="xl"
                emphasis="secondary"
                onClick={() => setActivity("text")}
              >
                <Play aria-hidden="true" size={14} fill="currentColor" /> Resume
                lesson
              </Button>
            </View>
            <View
              className="protolang-columns"
              layout="grid"
              align="start"
              padding="none"
              gap="sm"
            >
              <View className="protolang-column" padding="none" gap="sm">
                <View
                  className="protolang-top-grid"
                  columns={["fill", "fill"]}
                  layout="grid"
                  padding="none"
                  gap="sm"
                >
                  <StudyHistory />
                  <View
                    padding="md"
                    role="region"
                    aria-label="Language progress"
                    radius="sm"
                    border={[
                      "block-start",
                      "block-end",
                      "inline-start",
                      "inline-end",
                    ]}
                    depth={0}
                    gap="sm"
                    justify="between"
                  >
                    <View padding="none" gap="sm" flex="fixed">
                      <PanelTitle
                        title="Language progress"
                        detail={
                          <Badge
                            size="2xs"
                            appearance="outline"
                            emphasis="primary"
                          >
                            {courseLevel}
                          </Badge>
                        }
                      />
                      <View layout="grid" columns={2} padding="none" gap="sm">
                        <View padding="none" gap="xs">
                          <Stat
                            label="Language rating"
                            value={languageRating}
                            size="lg"
                            orientation="vertical"
                            monospace
                          />
                          <Text size="2xs" className="protolang-accent">
                            ↗ 36 this month
                          </Text>
                        </View>
                        <View padding="none" gap="xs">
                          <Stat
                            label="Words learned"
                            value="842"
                            size="lg"
                            orientation="vertical"
                            monospace
                          />
                          <Text size="2xs" className="protolang-accent">
                            +24 this week
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View
                      className="protolang-rating-trend"
                      padding="none"
                      flex="fixed"
                    >
                      <LineChart
                        aria-label="Language rating over the last month"
                        color="chart-3"
                        data={ratingHistory.map((y, x) => ({ x, y }))}
                        padding="none"
                        spark
                        yDomain="data"
                      />
                    </View>
                  </View>
                </View>
                <VocabularyPanel onPractice={practiceWord} />
                <View
                  className="protolang-bottom-grid"
                  columns={["fill", "fill"]}
                  layout="grid"
                  padding="none"
                  gap="sm"
                >
                  <SkillsPanel />
                  <TensesPanel />
                </View>
              </View>
              <View className="protolang-column" padding="none" gap="sm">
                <View className="protolang-stage" padding="none" gap="sm">
                  <QuickReview
                    reviewRef={quickReview}
                    queue={queue}
                    revealed={revealed}
                    onReveal={() => setRevealed(true)}
                    onReview={reviewCard}
                    onReset={() => setQueue(dueCards)}
                  />
                  <QuickChat />
                  {activity && (
                    <View ref={stage} padding="none">
                      <ActivityPanel
                        key={activity}
                        activity={activity}
                        onBack={() => setActivity(null)}
                      />
                    </View>
                  )}
                </View>
                <View
                  padding="md"
                  role="region"
                  aria-label="Practice queue"
                  radius="sm"
                  border={[
                    "block-start",
                    "block-end",
                    "inline-start",
                    "inline-end",
                  ]}
                  depth={0}
                  gap="sm"
                >
                  <PanelTitle title="Practice queue" />
                  <Button
                    className="protolang-practice-button"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    onClick={() => setActivity("mistakes")}
                  >
                    <RotateCcw
                      aria-hidden="true"
                      size={14}
                      strokeWidth={1.75}
                    />
                    <Text>Review recent mistakes</Text>
                  </Button>
                  <Button
                    className="protolang-practice-button"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    onClick={() => setActivity("voice")}
                  >
                    <Sparkles aria-hidden="true" size={14} strokeWidth={1.75} />
                    <Text>Try a café challenge</Text>
                  </Button>
                  <Button
                    className="protolang-practice-button"
                    size="sm"
                    appearance="ghost"
                    emphasis="secondary"
                    onClick={() => setActivity("meetups")}
                  >
                    <Clock3 aria-hidden="true" size={14} strokeWidth={1.75} />
                    <Text>Conversation meetup</Text>
                  </Button>
                </View>
                <View
                  padding="md"
                  role="region"
                  aria-label="Library"
                  radius="sm"
                  border={[
                    "block-start",
                    "block-end",
                    "inline-start",
                    "inline-end",
                  ]}
                  depth={0}
                  gap="sm"
                >
                  <PanelTitle title="Library" />
                  <ResourceLink resource={links.dictionary} />
                  <ResourceLink resource={links.news} />
                </View>
                <View
                  padding="md"
                  role="region"
                  aria-label="Media"
                  radius="sm"
                  border={[
                    "block-start",
                    "block-end",
                    "inline-start",
                    "inline-end",
                  ]}
                  depth={0}
                  gap="sm"
                >
                  <PanelTitle title="Media" />
                  <ResourceLink resource={links.tv} />
                  <ResourceLink resource={links.youtube} />
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View
        border="block-start"
        className="protolang-status"
        orientation="horizontal"
        align="center"
        justify="between"
        padding="sm"
        gap="md"
      >
        <View
          orientation="horizontal"
          align="center"
          size="2xs"
          emphasis="tertiary"
          width="auto"
        >
          <Radio aria-hidden="true" />
          <Text>Local study workspace</Text>
        </View>
        <Text size="2xs" emphasis="tertiary">
          Italian (Italy) · {courseLevel}
        </Text>
      </View>
    </Window>
  );
}
