// cspell:ignore Amira Isla
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import {
  Avatar,
  Badge,
  Button,
  DataTable,
  DropdownMenu,
  Input,
  InfoHover,
  ScrollArea,
  Separator,
  Table,
  Text,
  Toast,
  Timeline,
  View,
  type DataTableColumn,
  type TimelineItem,
} from "density-ui/react";
import {
  AppWindow,
  Bell,
  Building2,
  Copy,
  Check,
  Clock,
  KeyRound,
  Mail,
  Pencil,
  Ellipsis,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import "../example-app-root.css";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "./employee-directory.css";
import {
  administratorPortrait,
  employeePortraits,
} from "../../examplePortraits";

type Employee = {
  id: string;
  name: string;
  title: string;
  department: string;
  location: string;
  email: string;
  status: "Active" | "Invited" | "Setup required" | "Suspended";
  apps: number;
  joined: string;
  manager: string;
};

type ProfileField =
  "email" | "department" | "location" | "joined" | "manager" | "apps";
const profileFields: { key: ProfileField; label: string }[] = [
  { key: "email", label: "Email" },
  { key: "department", label: "Department" },
  { key: "location", label: "Location" },
  { key: "joined", label: "Start date" },
  { key: "manager", label: "Manager" },
  { key: "apps", label: "Application access" },
];

function ProfileCopyButton({
  label,
  value,
  onError,
}: {
  label: string;
  value: string;
  onError: (label: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const mounted = useRef(false);
  const attempt = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      attempt.current += 1;
      clearTimeout(resetTimer.current);
    };
  }, []);
  const copy = async () => {
    const currentAttempt = ++attempt.current;
    clearTimeout(resetTimer.current);
    setCopied(false);
    try {
      await navigator.clipboard.writeText(value);
      // Clipboard work can finish after another attempt or a profile switch.
      if (!mounted.current || attempt.current !== currentAttempt) return;
      setCopied(true);
      resetTimer.current = setTimeout(() => {
        if (mounted.current) setCopied(false);
      }, 2000);
    } catch {
      if (mounted.current && attempt.current === currentAttempt) onError(label);
    }
  };
  return (
    <Button
      size="sm"
      appearance="ghost"
      emphasis="secondary"
      square
      aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
      onClick={copy}
    >
      {copied ? (
        <Check aria-hidden="true" size={14} />
      ) : (
        <Copy aria-hidden="true" size={14} />
      )}
      <span role="status" className="employee-directory-sr-only">
        {copied ? `${label} copied` : ""}
      </span>
    </Button>
  );
}

function ProfileAttributes({
  employee,
  onCopyError,
}: {
  employee: Employee;
  onCopyError: (label: string) => void;
}) {
  return (
    <Table
      className="employee-directory-profile-attributes"
      size="sm"
      dividers
      columns={[
        {
          key: "attribute",
          header: <Text className="employee-directory-sr-only">Attribute</Text>,
        },
        {
          key: "value",
          header: <Text className="employee-directory-sr-only">Value</Text>,
        },
        {
          key: "actions",
          header: <Text className="employee-directory-sr-only">Actions</Text>,
        },
      ]}
      rows={profileFields.map(({ key, label }) => ({
        attribute: <Text emphasis="secondary">{label}</Text>,
        value: (
          <Text className="employee-directory-profile-value">
            {key === "apps"
              ? `${employee.apps} applications`
              : key === "joined"
                ? formatStartDate(employee.joined)
                : employee[key]}
          </Text>
        ),
        actions: (
          <View orientation="horizontal" padding="none" gap="xs">
            <ProfileCopyButton
              label={label}
              value={
                key === "apps"
                  ? `${employee.apps} applications`
                  : key === "joined"
                    ? formatStartDate(employee.joined)
                    : String(employee[key])
              }
              onError={onCopyError}
            />
            <Button
              size="sm"
              appearance="ghost"
              emphasis="secondary"
              square
              aria-label={`Edit ${label.toLowerCase()}`}
            >
              <Pencil aria-hidden="true" size={14} />
            </Button>
          </View>
        ),
      }))}
    />
  );
}

const initialEmployees: Employee[] = [
  {
    id: "maya",
    name: "Maya Chen",
    title: "Staff product designer",
    department: "Design",
    location: "New York",
    email: "maya@northstar.example",
    status: "Active",
    apps: 12,
    joined: "2023-03-12",
    manager: "Emma Thomas",
  },
  {
    id: "leo",
    name: "Leo Martin",
    title: "Software engineer",
    department: "Engineering",
    location: "London",
    email: "leo@northstar.example",
    status: "Invited",
    apps: 8,
    joined: "2026-11-04",
    manager: "Amira Patel",
  },
  {
    id: "amira",
    name: "Amira Patel",
    title: "Engineering manager",
    department: "Engineering",
    location: "San Francisco",
    email: "amira@northstar.example",
    status: "Active",
    apps: 16,
    joined: "2022-06-08",
    manager: "—",
  },
  {
    id: "owen",
    name: "Owen Brooks",
    title: "Account executive",
    department: "Sales",
    location: "Austin",
    email: "owen@northstar.example",
    status: "Suspended",
    apps: 6,
    joined: "2024-01-16",
    manager: "Jack Hall",
  },
  {
    id: "sara",
    name: "Sara Kim",
    title: "Product manager",
    department: "Product",
    location: "New York",
    email: "sara@northstar.example",
    status: "Active",
    apps: 11,
    joined: "2023-09-02",
    manager: "—",
  },
  {
    id: "noah",
    name: "Noah Wilson",
    title: "Customer success lead",
    department: "Customer success",
    location: "Toronto",
    email: "noah@northstar.example",
    status: "Invited",
    apps: 7,
    joined: "2026-11-05",
    manager: "Evelyn Scott",
  },
  {
    id: "isabel",
    name: "Isabel Garcia",
    title: "People operations partner",
    department: "People",
    location: "Madrid",
    email: "isabel@northstar.example",
    status: "Active",
    apps: 9,
    joined: "2024-05-20",
    manager: "Oliver White",
  },
  {
    id: "ethan",
    name: "Ethan Davis",
    title: "Security engineer",
    department: "Engineering",
    location: "Seattle",
    email: "ethan@northstar.example",
    status: "Active",
    apps: 18,
    joined: "2023-02-14",
    manager: "Amira Patel",
  },
  {
    id: "grace",
    name: "Grace Lee",
    title: "Marketing director",
    department: "Marketing",
    location: "Los Angeles",
    email: "grace@northstar.example",
    status: "Active",
    apps: 10,
    joined: "2022-07-11",
    manager: "—",
  },
  {
    id: "finn",
    name: "Finn Taylor",
    title: "Finance analyst",
    department: "Finance",
    location: "Dublin",
    email: "finn@northstar.example",
    status: "Setup required",
    apps: 5,
    joined: "2026-11-06",
    manager: "Alice Green",
  },
  {
    id: "ava",
    name: "Ava Robinson",
    title: "Research lead",
    department: "Design",
    location: "Berlin",
    email: "ava@northstar.example",
    status: "Active",
    apps: 8,
    joined: "2024-10-03",
    manager: "Emma Thomas",
  },
  {
    id: "sam",
    name: "Sam Cooper",
    title: "Platform engineer",
    department: "Engineering",
    location: "Boston",
    email: "sam@northstar.example",
    status: "Active",
    apps: 14,
    joined: "2023-04-19",
    manager: "Amira Patel",
  },
  {
    id: "liam-morgan",
    name: "Liam Morgan",
    title: "Software engineer",
    department: "Engineering",
    location: "New York",
    email: "liam.morgan@northstar.example",
    status: "Active",
    apps: 5,
    joined: "2025-06-09",
    manager: "Amira Patel",
  },
  {
    id: "mia-campbell",
    name: "Mia Campbell",
    title: "Marketing manager",
    department: "Marketing",
    location: "London",
    email: "mia.campbell@northstar.example",
    status: "Active",
    apps: 6,
    joined: "2024-09-16",
    manager: "Grace Lee",
  },
  {
    id: "zoe-turner",
    name: "Zoe Turner",
    title: "Platform engineer",
    department: "Engineering",
    location: "San Francisco",
    email: "zoe.turner@northstar.example",
    status: "Active",
    apps: 7,
    joined: "2026-02-02",
    manager: "Amira Patel",
  },
  {
    id: "emma-thomas",
    name: "Emma Thomas",
    title: "Design manager",
    department: "Design",
    location: "Austin",
    email: "emma.thomas@northstar.example",
    status: "Active",
    apps: 8,
    joined: "2022-04-11",
    manager: "—",
  },
  {
    id: "oliver-white",
    name: "Oliver White",
    title: "People director",
    department: "People",
    location: "Toronto",
    email: "oliver.white@northstar.example",
    status: "Active",
    apps: 9,
    joined: "2022-01-17",
    manager: "—",
  },
  {
    id: "alice-green",
    name: "Alice Green",
    title: "Finance director",
    department: "Finance",
    location: "Berlin",
    email: "alice.green@northstar.example",
    status: "Active",
    apps: 10,
    joined: "2021-11-08",
    manager: "—",
  },
  {
    id: "jack-hall",
    name: "Jack Hall",
    title: "Sales director",
    department: "Sales",
    location: "New York",
    email: "jack.hall@northstar.example",
    status: "Active",
    apps: 11,
    joined: "2022-08-22",
    manager: "—",
  },
  {
    id: "evelyn-scott",
    name: "Evelyn Scott",
    title: "Customer success director",
    department: "Customer success",
    location: "London",
    email: "evelyn.scott@northstar.example",
    status: "Active",
    apps: 12,
    joined: "2023-01-09",
    manager: "—",
  },
  {
    id: "james-adams",
    name: "James Adams",
    title: "Software engineer",
    department: "Engineering",
    location: "San Francisco",
    email: "james.adams@northstar.example",
    status: "Active",
    apps: 13,
    joined: "2023-09-09",
    manager: "Amira Patel",
  },
  {
    id: "chloe-baker",
    name: "Chloe Baker",
    title: "Product designer",
    department: "Design",
    location: "Austin",
    email: "chloe.baker@northstar.example",
    status: "Invited",
    apps: 14,
    joined: "2024-10-10",
    manager: "Emma Thomas",
  },
  {
    id: "lucas-hill",
    name: "Lucas Hill",
    title: "Account executive",
    department: "Sales",
    location: "Toronto",
    email: "lucas.hill@northstar.example",
    status: "Active",
    apps: 15,
    joined: "2025-01-11",
    manager: "Jack Hall",
  },
  {
    id: "ella-wright",
    name: "Ella Wright",
    title: "Content strategist",
    department: "Marketing",
    location: "Berlin",
    email: "ella.wright@northstar.example",
    status: "Active",
    apps: 16,
    joined: "2026-02-12",
    manager: "Grace Lee",
  },
  {
    id: "henry-king",
    name: "Henry King",
    title: "Data engineer",
    department: "Engineering",
    location: "New York",
    email: "henry.king@northstar.example",
    status: "Active",
    apps: 17,
    joined: "2023-03-13",
    manager: "Amira Patel",
  },
  {
    id: "lily-walker",
    name: "Lily Walker",
    title: "People operations specialist",
    department: "People",
    location: "London",
    email: "lily.walker@northstar.example",
    status: "Active",
    apps: 18,
    joined: "2024-04-14",
    manager: "Oliver White",
  },
  {
    id: "benjamin-young",
    name: "Benjamin Young",
    title: "Product analyst",
    department: "Product",
    location: "San Francisco",
    email: "benjamin.young@northstar.example",
    status: "Active",
    apps: 5,
    joined: "2025-05-15",
    manager: "Sara Kim",
  },
  {
    id: "sofia-allen",
    name: "Sofia Allen",
    title: "Finance analyst",
    department: "Finance",
    location: "Austin",
    email: "sofia.allen@northstar.example",
    status: "Active",
    apps: 6,
    joined: "2026-06-16",
    manager: "Alice Green",
  },
  {
    id: "william-harris",
    name: "William Harris",
    title: "Customer success manager",
    department: "Customer success",
    location: "Toronto",
    email: "william.harris@northstar.example",
    status: "Active",
    apps: 7,
    joined: "2023-07-17",
    manager: "Evelyn Scott",
  },
  {
    id: "ruby-clark",
    name: "Ruby Clark",
    title: "Brand designer",
    department: "Design",
    location: "Berlin",
    email: "ruby.clark@northstar.example",
    status: "Active",
    apps: 8,
    joined: "2024-08-18",
    manager: "Emma Thomas",
  },
  {
    id: "daniel-lewis",
    name: "Daniel Lewis",
    title: "Software engineer",
    department: "Engineering",
    location: "New York",
    email: "daniel.lewis@northstar.example",
    status: "Invited",
    apps: 9,
    joined: "2025-09-19",
    manager: "Amira Patel",
  },
  {
    id: "lucy-evans",
    name: "Lucy Evans",
    title: "Growth marketer",
    department: "Marketing",
    location: "London",
    email: "lucy.evans@northstar.example",
    status: "Active",
    apps: 10,
    joined: "2026-10-20",
    manager: "Grace Lee",
  },
  {
    id: "alexander-reed",
    name: "Alexander Reed",
    title: "Sales engineer",
    department: "Sales",
    location: "San Francisco",
    email: "alexander.reed@northstar.example",
    status: "Active",
    apps: 11,
    joined: "2023-01-21",
    manager: "Jack Hall",
  },
  {
    id: "isla-parker",
    name: "Isla Parker",
    title: "Product researcher",
    department: "Design",
    location: "Austin",
    email: "isla.parker@northstar.example",
    status: "Active",
    apps: 12,
    joined: "2024-02-22",
    manager: "Emma Thomas",
  },
  {
    id: "michael-ross",
    name: "Michael Ross",
    title: "Infrastructure engineer",
    department: "Engineering",
    location: "Toronto",
    email: "michael.ross@northstar.example",
    status: "Active",
    apps: 13,
    joined: "2025-03-23",
    manager: "Amira Patel",
  },
  {
    id: "charlotte-bell",
    name: "Charlotte Bell",
    title: "Recruiter",
    department: "People",
    location: "Berlin",
    email: "charlotte.bell@northstar.example",
    status: "Active",
    apps: 14,
    joined: "2026-04-24",
    manager: "Oliver White",
  },
  {
    id: "matthew-ward",
    name: "Matthew Ward",
    title: "Product manager",
    department: "Product",
    location: "New York",
    email: "matthew.ward@northstar.example",
    status: "Active",
    apps: 15,
    joined: "2023-05-25",
    manager: "Sara Kim",
  },
  {
    id: "freya-wood",
    name: "Freya Wood",
    title: "Accountant",
    department: "Finance",
    location: "London",
    email: "freya.wood@northstar.example",
    status: "Active",
    apps: 16,
    joined: "2024-06-01",
    manager: "Alice Green",
  },
  {
    id: "david-hughes",
    name: "David Hughes",
    title: "Support specialist",
    department: "Customer success",
    location: "San Francisco",
    email: "david.hughes@northstar.example",
    status: "Active",
    apps: 17,
    joined: "2025-07-02",
    manager: "Evelyn Scott",
  },
  {
    id: "eleanor-james",
    name: "Eleanor James",
    title: "Communications manager",
    department: "Marketing",
    location: "Austin",
    email: "eleanor.james@northstar.example",
    status: "Invited",
    apps: 18,
    joined: "2026-08-03",
    manager: "Grace Lee",
  },
  {
    id: "joseph-bennett",
    name: "Joseph Bennett",
    title: "Software engineer",
    department: "Engineering",
    location: "Toronto",
    email: "joseph.bennett@northstar.example",
    status: "Active",
    apps: 5,
    joined: "2023-09-04",
    manager: "Amira Patel",
  },
  {
    id: "harper-kelly",
    name: "Harper Kelly",
    title: "Product designer",
    department: "Design",
    location: "Berlin",
    email: "harper.kelly@northstar.example",
    status: "Active",
    apps: 6,
    joined: "2024-10-05",
    manager: "Emma Thomas",
  },
  {
    id: "thomas-price",
    name: "Thomas Price",
    title: "Account executive",
    department: "Sales",
    location: "New York",
    email: "thomas.price@northstar.example",
    status: "Active",
    apps: 7,
    joined: "2025-01-06",
    manager: "Jack Hall",
  },
  {
    id: "penelope-sanders",
    name: "Penelope Sanders",
    title: "Security engineer",
    department: "Engineering",
    location: "London",
    email: "penelope.sanders@northstar.example",
    status: "Active",
    apps: 8,
    joined: "2026-02-07",
    manager: "Amira Patel",
  },
  {
    id: "samuel-foster",
    name: "Samuel Foster",
    title: "People coordinator",
    department: "People",
    location: "San Francisco",
    email: "samuel.foster@northstar.example",
    status: "Active",
    apps: 9,
    joined: "2023-03-08",
    manager: "Oliver White",
  },
  {
    id: "victoria-collins",
    name: "Victoria Collins",
    title: "Product analyst",
    department: "Product",
    location: "Austin",
    email: "victoria.collins@northstar.example",
    status: "Active",
    apps: 10,
    joined: "2024-04-09",
    manager: "Sara Kim",
  },
  {
    id: "andrew-brooks",
    name: "Andrew Brooks",
    title: "Finance analyst",
    department: "Finance",
    location: "Toronto",
    email: "andrew.brooks@northstar.example",
    status: "Active",
    apps: 11,
    joined: "2025-05-10",
    manager: "Alice Green",
  },
  {
    id: "nora-russell",
    name: "Nora Russell",
    title: "Support engineer",
    department: "Customer success",
    location: "Berlin",
    email: "nora.russell@northstar.example",
    status: "Active",
    apps: 12,
    joined: "2026-06-11",
    manager: "Evelyn Scott",
  },
  {
    id: "oscar-hayes",
    name: "Oscar Hayes",
    title: "Platform engineer",
    department: "Engineering",
    location: "New York",
    email: "oscar.hayes@northstar.example",
    status: "Invited",
    apps: 13,
    joined: "2023-07-12",
    manager: "Amira Patel",
  },
  {
    id: "clara-powell",
    name: "Clara Powell",
    title: "Marketing specialist",
    department: "Marketing",
    location: "London",
    email: "clara.powell@northstar.example",
    status: "Active",
    apps: 14,
    joined: "2024-08-13",
    manager: "Grace Lee",
  },
];

// Assign portraits once by stable record ID so sorting and removal never change a face.
const portraitsByEmployeeId = new Map(
  initialEmployees.map((employee, index) => [
    employee.id,
    employeePortraits[index % employeePortraits.length],
  ]),
);

function formatStartDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

function employeeHistory(employee: Employee): TimelineItem[] {
  const started = formatStartDate(employee.joined);
  const hasActivatedAccess =
    employee.status === "Active" || employee.status === "Suspended";
  return [
    {
      id: "status",
      title:
        employee.status === "Active"
          ? "Workspace access reviewed"
          : employee.status === "Invited"
            ? "Invitation awaiting acceptance"
            : employee.status === "Setup required"
              ? "HR setup required"
              : "Workspace access suspended",
      detail: "Demo directory status",
      meta: "Nov 6, 2026",
    },
    {
      id: "apps",
      title: hasActivatedAccess
        ? "Application access reviewed"
        : "Application list prepared",
      detail: `${employee.apps} applications`,
      meta: "Nov 6, 2026",
    },
    {
      id: "manager",
      title:
        employee.manager === "—" ? "No manager assigned" : "Manager assigned",
      detail:
        employee.manager === "—" ? "Top-level team member" : employee.manager,
      meta: started,
    },
    {
      id: "location",
      title: "Work location added",
      detail: employee.location,
      meta: started,
    },
    {
      id: "department",
      title: "Department assigned",
      detail: employee.department,
      meta: started,
    },
    {
      id: "onboarding",
      title: hasActivatedAccess
        ? "Workspace invitation accepted"
        : employee.status === "Invited"
          ? "Invitation sent"
          : "HR onboarding started",
      detail: employee.email,
      meta: started,
    },
    {
      id: "profile",
      title: "Employee details added",
      detail: employee.title,
      meta: started,
    },
    { id: "created", title: "Employee record created", meta: started },
  ].map((item) => ({
    ...item,
    title: <Text emphasis="secondary">{item.title}</Text>,
    detail: item.detail ? (
      <Text emphasis="tertiary">{item.detail}</Text>
    ) : undefined,
    meta: item.meta ? <Text emphasis="tertiary">{item.meta}</Text> : undefined,
  }));
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}
function statusColor(status: Employee["status"]) {
  return status === "Suspended"
    ? "destructive"
    : status === "Invited" || status === "Setup required"
      ? "warning"
      : undefined;
}

export default function EmployeeDirectoryExample() {
  const profileId = useId();
  const [{ profile: profileWidth }, setPaneSize] =
    useExamplePaneSizes("employee-directory");
  const employees = initialEmployees;
  const profile = employees[0];
  const [query, setQuery] = useState("");
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const [feedbackColor, setFeedbackColor] = useState<"success" | "destructive">(
    "success",
  );
  const notify = (
    message: string,
    color: "success" | "destructive" = "success",
  ) => {
    setFeedbackColor(color);
    setAnnouncement(message);
  };
  const [resentIds, setResentIds] = useState<string[]>([]);
  const rows = employees.filter((employee) =>
    `${employee.name} ${employee.title} ${employee.department} ${employee.email}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const pendingSelection = employees.filter(
    (employee) =>
      selectedRowIds.includes(employee.id) && employee.status === "Invited",
  );
  const resend = (employee: Employee) => {
    setResentIds((ids) => [...new Set([...ids, employee.id])]);
    notify(`Demo invite resent to ${employee.name}`);
  };
  const columns: DataTableColumn<Employee>[] = [
    {
      id: "employee",
      header: "Employee",
      accessor: (employee) => employee.name,
      cell: (employee) => (
        <View orientation="horizontal" padding="none" gap="sm" align="center">
          <Avatar
            alt={employee.name}
            src={portraitsByEmployeeId.get(employee.id)?.src}
            fallback={initials(employee.name)}
            size="sm"
          />
          <View padding="none" gap="none">
            <Text size="sm">{employee.name}</Text>
            <Text emphasis="secondary" size="sm">
              {employee.title}
            </Text>
          </View>
        </View>
      ),
    },
    {
      id: "department",
      header: "Department",
      accessor: (employee) => employee.department,
    },
    {
      id: "startDate",
      header: "Start date",
      accessor: (employee) => new Date(employee.joined),
      cell: (employee) => <Text>{formatStartDate(employee.joined)}</Text>,
    },
    {
      id: "manager",
      header: "Manager",
      accessor: (employee) => employee.manager,
    },
    {
      id: "apps",
      header: "Apps",
      accessor: (employee) => employee.apps,
      cell: (employee) => <Text>{employee.apps} apps</Text>,
    },
    {
      id: "status",
      header: "Status",
      accessor: (employee) => employee.status,
      cell: (employee) => (
        <Badge
          color={statusColor(employee.status)}
          appearance={employee.status === "Active" ? "outline" : undefined}
          emphasis={employee.status === "Active" ? "primary" : undefined}
        >
          {employee.status}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: <Text className="employee-directory-sr-only">Actions</Text>,
      sortable: false,
      cell: (employee) => (
        <View orientation="horizontal" padding="none" gap="sm" justify="end">
          {employee.status === "Invited" && (
            <Button
              size="sm"
              emphasis="secondary"
              onClick={() => resend(employee)}
            >
              {resentIds.includes(employee.id)
                ? "Resend again"
                : "Resend invite"}
            </Button>
          )}
          <DropdownMenu
            size="sm"
            align="end"
            trigger={
              <Button
                aria-label={`Actions for ${employee.name}`}
                appearance="ghost"
                emphasis="tertiary"
                square
              >
                <Ellipsis size={16} aria-hidden="true" />
              </Button>
            }
            items={[
              {
                id: "remove",
                title: "Remove employee",
                color: "destructive",
              },
              ...(employee.status === "Invited"
                ? [
                    {
                      id: "resend",
                      title: "Resend invite",
                      onClick: () => resend(employee),
                    },
                  ]
                : []),
            ]}
          />
        </View>
      ),
    },
  ];

  return (
    <View
      role="region"
      aria-label="Employee directory example"
      columns={["auto", "fill"]}
      rows={["auto", "fill"]}
      overflow="hidden"
      className="example-app-root employee-directory"
      layout="grid"
      depth={0}
      padding="none"
      gap="none"
    >
      <View
        padding="md"
        className="employee-directory-top-bar"
        aria-label="Directory toolbar"
        orientation="horizontal"
        align="center"
        justify="between"
        border="block-end"
        gap="xl"
      >
        <View
          width="auto"
          orientation="horizontal"
          align="center"
          gap="xs"
          padding="none"
        >
          <Text title>Employee directory</Text>
          <InfoHover
            aria-label="About the employee directory"
            tooltip="Browse employee profiles, app access, and account status."
            emphasis="secondary"
            size="sm"
          />
        </View>
        <View
          width="auto"
          orientation="horizontal"
          align="center"
          gap="md"
          padding="none"
        >
          <Button
            aria-label="Notifications"
            square
            appearance="ghost"
            emphasis="tertiary"
          >
            <Bell size={16} aria-hidden="true" />
          </Button>
          <Avatar
            alt="Workspace administrator"
            src={administratorPortrait.src}
            fallback="JD"
            size="xs"
          />
        </View>
      </View>
      <View
        padding="md"
        role="navigation"
        aria-label="Workspace navigation"
        size="sm"
        orientation="vertical"
        align="center"
        justify="between"
        border="inline-end"
        gap="xl"
      >
        <View orientation="vertical" align="center" gap="none" padding="none">
          <Button
            aria-label="Employees"
            title="Employees"
            aria-current="page"
            selected
            size="xl"
            square
            appearance="ghost"
            emphasis="primary"
          >
            <Users size={20} aria-hidden="true" />
          </Button>
          <Button
            aria-label="Organization"
            title="Organization"
            size="xl"
            square
            appearance="ghost"
            emphasis="primary"
          >
            <Building2 size={20} aria-hidden="true" />
          </Button>
          <Button
            aria-label="Applications"
            title="Applications"
            size="xl"
            square
            appearance="ghost"
            emphasis="primary"
          >
            <AppWindow size={20} aria-hidden="true" />
          </Button>
          <Button
            aria-label="Access"
            title="Access"
            size="xl"
            square
            appearance="ghost"
            emphasis="primary"
          >
            <KeyRound size={20} aria-hidden="true" />
          </Button>
          <Button
            aria-label="Security"
            title="Security"
            size="xl"
            square
            appearance="ghost"
            emphasis="primary"
          >
            <ShieldCheck size={20} aria-hidden="true" />
          </Button>
          <Button
            aria-label="Invitations"
            title="Invitations"
            size="xl"
            square
            appearance="ghost"
            emphasis="primary"
          >
            <Mail size={20} aria-hidden="true" />
          </Button>
          <Button
            aria-label="Activity"
            title="Activity"
            size="xl"
            square
            appearance="ghost"
            emphasis="primary"
          >
            <Clock size={20} aria-hidden="true" />
          </Button>
        </View>
        <Button
          aria-label="Settings"
          title="Settings"
          size="xl"
          square
          appearance="ghost"
          emphasis="primary"
        >
          <Settings size={20} aria-hidden="true" />
        </Button>
      </View>
      <View
        padding="md"
        // eslint-disable-next-line examples/no-raw-styles -- Apply the saved profile width while retaining the narrow layout's stacked panels.
        style={
          {
            "--employee-profile-width":
              profileWidth === undefined ? undefined : `${profileWidth}px`,
          } as CSSProperties
        }
        className="employee-directory-workspace"
        overflow="hidden"
        layout="grid"
        depth={0}
        gap="none"
      >
        <View
          rows={["auto", "fill"]}
          layout="grid"
          padding="none"
          gap="lg"
          overflow="hidden"
        >
          <View
            columns={["fill", "fill"]}
            flex="fixed"
            className="employee-directory-list-toolbar"
            aria-label="Employee list controls"
            padding="none"
            layout="grid"
            orientation="horizontal"
            align="center"
            border="none"
            gap="xl"
          >
            <ScrollArea
              orientation="horizontal"
              className="employee-directory-selection-scroll"
            >
              {selectedRowIds.length === 0 ? (
                <Text emphasis="secondary" wrap={false}>
                  {employees.length} employees
                </Text>
              ) : (
                <View
                  className="employee-directory-bulk"
                  orientation="horizontal"
                  padding="none"
                  gap="sm"
                  align="center"
                  aria-label="Selected employees"
                >
                  <Text emphasis="primary" wrap={false}>
                    {selectedRowIds.length} selected
                  </Text>
                  <Button
                    emphasis="secondary"
                    size="sm"
                    onClick={() => setSelectedRowIds([])}
                  >
                    Clear selection
                  </Button>
                  <Button
                    emphasis="secondary"
                    size="sm"
                    disabled={pendingSelection.length === 0}
                    aria-label={`Resend invites (${pendingSelection.length})`}
                    onClick={() => {
                      pendingSelection.forEach(resend);
                      notify(
                        `Demo invites resent to ${pendingSelection.length} pending employees`,
                      );
                    }}
                  >
                    Resend invites <Badge>{pendingSelection.length}</Badge>
                  </Button>
                </View>
              )}
            </ScrollArea>
            <Input
              type="search"
              aria-label="Search employees"
              placeholder="Search employees…"
              value={query}
              onValueChange={setQuery}
              childrenStart={<Search aria-hidden="true" size={16} />}
            />
          </View>
          <DataTable
            rows={rows}
            columns={columns}
            padding="sm"
            getRowId={(employee) => employee.id}
            isRowActive={(employee) => employee.id === profile.id}
            selectedRowIds={selectedRowIds}
            onSelectedRowIdsChange={setSelectedRowIds}
            hover
            dividers
            className="employee-directory-table"
            emptyState={{
              title: "No employees found",
              subtitle: "Try a different name, role, or department.",
              action: {
                label: "Clear search",
                onClick: () => setQuery(""),
              },
            }}
          />
        </View>
        <ExampleResizeRail
          label="Resize employee profile"
          controls={profileId}
          orientation="vertical"
          controlledSide="after"
          minRem={16}
          otherMinRem={26}
          onResize={(width) => setPaneSize("profile", width)}
        />
        <View
          border="none"
          role="complementary"
          id={profileId}
          aria-label="Employee profile"
          overflow="hidden"
          className="employee-directory-profile"
          depth={1}
          padding="none"
          gap="none"
        >
          <ScrollArea className="employee-directory-profile-scroll">
            <View
              className="employee-directory-profile-content"
              padding="none"
              gap="3xl"
            >
              <View
                className="employee-directory-profile-identity"
                padding="none"
                orientation="horizontal"
                align="center"
                gap="3xl"
              >
                <Avatar
                  className="employee-directory-profile-avatar"
                  alt={profile.name}
                  src={portraitsByEmployeeId.get(profile.id)?.profileSrc}
                  fallback={initials(profile.name)}
                  size="lg"
                />
                <View padding="none" gap="xs" align="start">
                  <Text as="h2" title size="lg">
                    {profile.name}
                  </Text>
                  <Text emphasis="secondary">{profile.title}</Text>
                  <Badge
                    color={statusColor(profile.status)}
                    appearance={
                      profile.status === "Active" ? "outline" : undefined
                    }
                    emphasis={
                      profile.status === "Active" ? "primary" : undefined
                    }
                  >
                    {profile.status}
                  </Badge>
                </View>
              </View>
              <Separator />
              <ProfileAttributes
                employee={profile}
                onCopyError={(label) =>
                  notify(`Unable to copy ${label.toLowerCase()}`, "destructive")
                }
              />
              <Separator />
              <Text title>Employee history</Text>
              <Timeline
                aria-label="Employee history"
                size="sm"
                showHairline
                items={employeeHistory(profile)}
              />
            </View>
          </ScrollArea>
        </View>
      </View>
      {announcement && (
        <View
          border="none"
          depth={0}
          className="employee-directory-toast"
          padding="none"
        >
          <Toast
            title={announcement}
            subtitle="Changes apply to this demo session only."
            color={feedbackColor}
            dismissable
            onOpenChange={(open) => {
              if (!open) setAnnouncement("");
            }}
          />
        </View>
      )}
    </View>
  );
}
