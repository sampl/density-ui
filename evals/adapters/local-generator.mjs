import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const header = (title, docs) => `import type { ReactNode } from 'react';
import { Avatar, Badge, Button, Checkbox, Input, Label, ListItem, Navigation, Panel, Progress, Select, Stat, Table, Textarea, Timeline, Toolbar, Tree, View } from 'density-ui/react';
const documentationFingerprint = '${docs}';
const Documentation = () => <Badge emphasis="secondary" size="sm">Docs ${docs}</Badge>;
const Header = ({ children }: { children: ReactNode }) => <Toolbar aria-label="${title} toolbar" depth="1" size="sm" childrenStart={<Label as="h1" size="md">${title}</Label>} childrenEnd={children} />;
`;

const promptSources = {
  "application-settings": (docs) => `${header("Application settings", docs)}
export function App() { return <Panel border="border" gap="none" padding={false}><Header children={<Documentation />} /><div style={{ display: 'grid', gridTemplateColumns: '14rem minmax(0, 1fr)', minHeight: '48rem' }}><Panel border="border"><Navigation aria-label="Settings sections" activeId="notifications" orientation="vertical" items={[{ id: 'general', label: 'General' }, { id: 'members', label: 'Members' }, { id: 'notifications', label: 'Notifications' }, { id: 'security', label: 'Security' }]} /></Panel><main style={{ maxWidth: '48rem', padding: '2rem' }}><View gap="lg" padding={false}><View gap="xs" padding={false}><Label as="h2" size="lg">Notification preferences</Label><Label emphasis="secondary">Choose when the workspace should contact you.</Label></View><Panel border="border" gap="md"><Select label="Digest schedule" defaultValue="weekly" items={[{ value: 'daily', label: 'Daily summary' }, { value: 'weekly', label: 'Weekly summary' }]} /><Checkbox defaultChecked>Email me when a teammate mentions me</Checkbox><Checkbox defaultChecked>Send release summaries</Checkbox><Checkbox>Send product research invitations</Checkbox></Panel><Panel border="border" gap="sm"><Input label="Workspace name" defaultValue="Northstar product" /><Input label="Reply-to address" defaultValue="team@northstar.example" /></Panel><View justify="end" orientation="horizontal" padding={false}><Button type="button">Discard</Button><Button emphasis="primary" type="button">Save changes</Button></View></View></main></div></Panel>; }`,
  "cad-application-shell": (docs) => `${header("Gearbox assembly", docs)}
export function App() { return <Panel border="border" gap="none" padding={false}><Header children={<View orientation="horizontal" padding={false}><Documentation /><Button emphasis="primary" type="button">Export drawing</Button></View>} /><div style={{ display: 'grid', gridTemplateColumns: '4rem minmax(0, 1fr) 18rem', minHeight: '48rem' }}><Panel border="border" gap="sm"><Button aria-label="Select tool" square type="button">↖</Button><Button aria-label="Sketch tool" square type="button">◇</Button><Button aria-label="Extrude tool" square type="button">⇧</Button><Button aria-label="Inspect tool" square type="button">⌕</Button></Panel><main style={{ padding: '1rem' }}><Panel aria-label="Three-dimensional assembly canvas" border="border" depth="1" padding={false} style={{ height: '100%' }}><div style={{ alignItems: 'center', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', justifyContent: 'center' }}><Label as="strong" size="lg">◉</Label><Label as="strong" size="lg">╲╱</Label><Label emphasis="secondary">Front orthographic · 1:1</Label></div></Panel></main><Panel border="border" gap="md"><Label as="h2" size="md">Assembly tree</Label><ListItem title="Gearbox housing" subtitle="Visible · locked" /><ListItem title="Output shaft" subtitle="Visible · selected" /><ListItem title="Bearing set" subtitle="Visible" /><Label as="h2" size="md">Properties</Label><ListItem title="Material" subtitle="Stainless steel" /><ListItem title="Mass" subtitle="4.28 kg" /></Panel></div></Panel>; }`,
  "company-wiki-editor": (docs) => `${header("Engineering handbook", docs)}
export function App() { return <Panel border="border" gap="none" padding={false}><Header children={<View orientation="horizontal" padding={false}><Documentation /><Button emphasis="primary" type="button">Publish</Button></View>} /><div style={{ display: 'grid', gridTemplateColumns: '17rem minmax(0, 1fr) 15rem', minHeight: '48rem' }}><Panel border="border" gap="sm"><Input aria-label="Search handbook" placeholder="Search handbook" size="sm" /><Tree aria-label="Handbook pages" expandedIds={['guides']} items={[{ id: 'start', label: 'Getting started' }, { id: 'guides', label: 'Guides', children: [{ id: 'deploy', label: 'Deployments' }, { id: 'access', label: 'Access requests' }] }, { id: 'decisions', label: 'Decisions' }]} selectedId="deploy" /></Panel><main style={{ padding: '2rem' }}><View gap="lg" padding={false}><View gap="xs" padding={false}><Label as="h2" size="lg">Deployment guide</Label><Label emphasis="secondary">Edited by Maya Chen · Updated today</Label></View><Textarea aria-label="Deployment guide body" defaultValue={'# Before you deploy\\n\\nConfirm the release owner, validate the change list, and announce the window in #shipping.\\n\\n## Rollback\\n\\nKeep the previous build available until the post-deploy check is complete.'} rows={16} /><Button type="button">Preview changes</Button></View></main><Panel border="border" gap="sm"><Label as="h2" size="sm">On this page</Label><ListItem title="Before you deploy" /><ListItem title="Rollback" /><Label as="h2" size="sm">Page metadata</Label><ListItem title="Owner" subtitle="Platform team" /><ListItem title="Status" subtitle="Verified" /></Panel></div></Panel>; }`,
  "crm-customer-wizard": (docs) => `${header("Add customer", docs)}
export function App() { return <main style={{ margin: '0 auto', maxWidth: '64rem', padding: '3rem 1rem' }} aria-label="Customer creation wizard"><View gap="xl" padding={false}><View gap="sm" padding={false}><View justify="between" orientation="horizontal" padding={false}><View gap="xs" padding={false}><Label as="h1" size="lg">Add customer</Label><Label emphasis="secondary">Create a new account record for the sales team.</Label></View><Documentation /></View><Progress aria-label="Wizard completion" label="Step 1 of 4" showValue value={25} /><Navigation aria-label="Customer creation steps" activeId="details" variant="underline-tabs" items={[{ id: 'details', label: '1. Details' }, { id: 'contacts', label: '2. Contacts' }, { id: 'owner', label: '3. Ownership' }, { id: 'review', label: '4. Review' }]} /></View><div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'minmax(0, 1fr) 18rem' }}><Panel border="border" gap="lg"><Label as="h2" size="md">Customer details</Label><Input label="Company name" defaultValue="Northstar Labs" /><Input label="Website" defaultValue="northstar.example" /><Select label="Customer segment" defaultValue="growth" items={[{ value: 'startup', label: 'Startup' }, { value: 'growth', label: 'Growth' }, { value: 'enterprise', label: 'Enterprise' }]} /><View justify="end" orientation="horizontal" padding={false}><Button type="button">Save draft</Button><Button emphasis="primary" type="button">Continue to contacts</Button></View></Panel><Panel border="border" gap="sm"><Label as="h2" size="md">Account context</Label><ListItem title="Lead source" subtitle="Product demo" /><ListItem title="Territory" subtitle="North America east" /><ListItem title="Suggested owner" subtitle="Maya Chen" /></Panel></div></View></main>; }`,
  "email-client": (docs) => `${header("Inbox", docs)}
export function App() { return <Panel border="border" gap="none" padding={false}><Header children={<Button emphasis="primary" type="button">Compose</Button>} /><div style={{ display: 'grid', gridTemplateColumns: '13rem 21rem minmax(0, 1fr)', minHeight: '48rem' }}><Panel border="border" gap="md"><Navigation aria-label="Mailboxes" activeId="inbox" orientation="vertical" items={[{ id: 'inbox', label: 'Inbox' }, { id: 'starred', label: 'Starred' }, { id: 'sent', label: 'Sent' }, { id: 'archive', label: 'Archive' }]} /><Documentation /></Panel><Panel border="border" gap="sm"><Input aria-label="Search messages" placeholder="Search messages" size="sm" /><ListItem active title="Maya Chen" subtitle="Launch timeline · 10:42" /><ListItem title="Riley Park" subtitle="Customer call follow-up · 09:18" /><ListItem title="Design operations" subtitle="Research notes · Yesterday" /></Panel><main style={{ padding: '2rem' }}><View gap="lg" padding={false}><View gap="sm" padding={false}><Label as="h2" size="lg">Launch timeline</Label><View align="center" orientation="horizontal" padding={false}><Avatar alt="Maya Chen" fallback="MC" /><View gap="none" padding={false}><Label>Maya Chen</Label><Label emphasis="secondary" size="sm">to Product team · 10:42</Label></View></View></View><Label>Hi team, we have confirmed the release window for next Thursday. Please add final notes before Wednesday afternoon.</Label><Panel border="border" gap="sm"><Textarea aria-label="Reply to Maya Chen" placeholder="Write a reply…" rows={4} /><View justify="end" orientation="horizontal" padding={false}><Button emphasis="primary" type="button">Send reply</Button></View></Panel></View></main></div></Panel>; }`,
  "issue-tracking-workspace": (docs) => `${header("Atlas · Sprint 18", docs)}
const columns = [{ title: 'Todo', cards: ['ENG-142 Improve empty states', 'ENG-155 Review billing copy'] }, { title: 'In progress', cards: ['ENG-149 Keyboard navigation', 'ENG-151 Event stream retry'] }, { title: 'Ready for review', cards: ['ENG-137 New project shell'] }];
export function App() { return <Panel border="border" gap="none" padding={false}><Header children={<Button emphasis="primary" type="button">New issue</Button>} /><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 20rem', minHeight: '48rem' }}><main style={{ padding: '1rem' }}><View gap="md" padding={false}><View justify="between" orientation="horizontal" padding={false}><Input aria-label="Filter issues" placeholder="Filter issues" size="sm" /><Documentation /></View><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>{columns.map((column) => <Panel key={column.title} border="border" gap="sm"><Label as="h2" size="sm">{column.title}</Label>{column.cards.map((card) => <Panel key={card} depth="2" gap="xs"><Label as="strong" size="sm">{card}</Label><Badge emphasis="secondary" size="sm">Product</Badge></Panel>)}</Panel>)}</div></View></main><Panel border="border" gap="md"><Label as="h2" size="md">ENG-149</Label><Label as="strong">Keyboard navigation</Label><Badge emphasis="secondary" size="sm">In progress</Badge><Label emphasis="secondary">Make the project switcher usable without a pointer.</Label><ListItem title="Assignee" subtitle="Maya Chen" /><ListItem title="Priority" subtitle="High" /></Panel></div></Panel>; }`,
  "online-payments-dashboard": (docs) => `${header("Payments overview", docs)}
export function App() { return <Panel border="border" gap="none" padding={false}><Header children={<Button emphasis="primary" type="button">Create payment link</Button>} /><main style={{ padding: '1.5rem' }}><View gap="lg" padding={false}><View gap="sm" orientation="horizontal" padding={false}><Panel border="border" style={{ flex: 1 }}><Stat label="Available balance" value="$24,820.00" /></Panel><Panel border="border" style={{ flex: 1 }}><Stat label="Pending payout" value="$8,420.00" /></Panel><Panel border="border" style={{ flex: 1 }}><Stat label="Successful payments" value="96.8%" /></Panel></View><Panel border="border" gap="sm"><View justify="between" orientation="horizontal" padding={false}><Label as="h2" size="md">Recent transactions</Label><Documentation /></View><Table dividers columns={[{ key: 'customer', header: 'Customer' }, { key: 'amount', header: 'Amount' }, { key: 'status', header: 'Status' }]} rows={[{ customer: 'Northstar Labs', amount: '$2,400.00', status: 'Succeeded' }, { customer: 'Orbit systems', amount: '$860.00', status: 'Pending' }, { customer: 'River & co.', amount: '$190.00', status: 'Succeeded' }]} /></Panel><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}><Panel border="border" gap="sm"><Label as="h2" size="md">Next payout</Label><Label as="strong" size="lg">$8,420.00</Label><Timeline aria-label="Payout status" items={[{ id: 'processing', title: 'Processing complete' }, { id: 'arrival', title: 'Scheduled for bank arrival' }]} /></Panel><Panel border="border" gap="sm"><Label as="h2" size="md">Risk overview</Label><Badge color="warning" size="sm">2 payments need review</Badge><Label emphasis="secondary">No chargebacks this month.</Label><Button type="button">Review payments</Button></Panel></div></View></main></Panel>; }`,
  "web-traffic-dashboard": (docs) => `${header("Traffic overview", docs)}
export function App() { return <Panel border="border" gap="none" padding={false}><Header children={<Documentation />} /><main style={{ padding: '1.5rem' }}><View gap="lg" padding={false}><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}><Panel border="border"><Stat label="Visitors" value="48,221" /></Panel><Panel border="border"><Stat label="Qualified visits" value="14,092" /></Panel><Panel border="border"><Stat label="Conversion rate" value="4.8%" /></Panel><Panel border="border"><Stat label="Avg. engagement" value="2m 18s" /></Panel></div><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(18rem, 1fr)' }}><Panel border="border" gap="md"><Label as="h2" size="md">Traffic trend</Label><div aria-label="Traffic trend chart" style={{ alignItems: 'end', display: 'flex', gap: '0.75rem', height: '13rem' }}>{[42, 68, 54, 86, 72, 94, 80, 110, 98, 126, 117, 140].map((height, index) => <div key={index} style={{ background: 'var(--dn-color-fill-primary)', flex: 1, height: height + 'px' }} />)}</div><Label emphasis="secondary" size="sm">Visitors are up 18% from the previous period.</Label></Panel><Panel border="border" gap="sm"><Label as="h2" size="md">Top referrers</Label><Progress label="Organic search" showValue value={72} /><Progress label="Direct" showValue value={44} /><Progress label="Partner sites" showValue value={23} /><Progress label="Email" showValue value={18} /></Panel></div><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}><Panel border="border" gap="sm"><Label as="h2" size="md">Highest-converting pages</Label><ListItem title="/pricing" subtitle="8.2% conversion rate" /><ListItem title="/customers/atlas" subtitle="6.8% conversion rate" /></Panel><Panel border="border" gap="sm"><Label as="h2" size="md">Recent activity</Label><Timeline aria-label="Analytics activity" items={[{ id: 'campaign', title: 'Campaign launch attributed 1,203 visits' }, { id: 'report', title: 'Weekly report shared with the team' }]} /></Panel></div></View></main></Panel>; }`,
};

export function createFixtureSource(promptId, documentation = []) {
  const source = promptSources[promptId];
  if (!source) throw new Error(`No local fixture is defined for ${promptId}`);
  return source(fingerprintDocumentation(documentation));
}

export async function generateFixture(input) {
  const destination = path.join(input.directory, "src", "App.tsx");
  await mkdir(path.dirname(destination), { recursive: true });
  const documentationFingerprint = fingerprintDocumentation(
    input.documentation ?? [],
  );
  await writeFile(
    destination,
    createFixtureSource(input.prompt.id, input.documentation),
    "utf8",
  );
  return {
    config: {
      id: "local-density-fixtures-v2",
      fixture: input.prompt.id,
      documentationFingerprint,
      deterministic: true,
    },
  };
}

export function fingerprintDocumentation(documentation) {
  return createHash("sha256")
    .update(
      documentation
        .map(
          ({ path: documentPath, sha256, content }) =>
            `${documentPath}:${sha256 ?? content ?? ""}`,
        )
        .join("\n"),
    )
    .digest("hex")
    .slice(0, 8);
}

async function main() {
  const input = JSON.parse(await readStdin());
  process.stdout.write(`${JSON.stringify(await generateFixture(input))}\n`);
}
function readStdin() {
  return new Promise((resolve, reject) => {
    let body = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      body += chunk;
    });
    process.stdin.on("end", () => resolve(body));
    process.stdin.on("error", reject);
  });
}
if (import.meta.url === new URL(process.argv[1], "file:").href)
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
