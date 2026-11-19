import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const header = (title, docs) => `import type { ReactNode } from 'react';
import { Avatar, Badge, Button, Checkbox, Input, Text, List, Navigation, Progress, Select, Stat, Table, Textarea, Timeline, Tree, View } from 'density-ui/react';
const documentationFingerprint = '${docs}';
const Documentation = () => <Badge emphasis="secondary" size="sm">Docs ${docs}</Badge>;
const Header = ({ children }: { children: ReactNode }) => (
  <View align="center" aria-label="${title} toolbar" border="none" depth={0} justify="between" orientation="horizontal" size="sm">
    <Text as="h1" size="md">${title}</Text>
    <View align="center" orientation="horizontal" padding={false} width="auto">{children}</View>
  </View>
);
`;

const promptSources = {
  "application-settings": (docs) => `${header("Application settings", docs)}
export function App() { return <View depth={0} border="border" gap="none" padding={false}><Header children={<Documentation />} /><div style={{ display: 'grid', gridTemplateColumns: '14rem minmax(0, 1fr)', minHeight: '48rem' }}><View depth={0} border="border"><Navigation aria-label="Settings sections" activeId="notifications" orientation="vertical" items={[{ id: 'general', label: 'General' }, { id: 'members', label: 'Members' }, { id: 'notifications', label: 'Notifications' }, { id: 'security', label: 'Security' }]} /></View><main style={{ maxWidth: '48rem', padding: '2rem' }}><View gap="lg" padding={false}><View gap="xs" padding={false}><Text as="h2" size="lg">Notification preferences</Text><Text emphasis="secondary">Choose when the workspace should contact you.</Text></View><View depth={0} border="border" gap="md"><Select label="Digest schedule" defaultValue="weekly" items={[{ value: 'daily', label: 'Daily summary' }, { value: 'weekly', label: 'Weekly summary' }]} /><Checkbox defaultChecked>Email me when a teammate mentions me</Checkbox><Checkbox defaultChecked>Send release summaries</Checkbox><Checkbox>Send product research invitations</Checkbox></View><View depth={0} border="border" gap="sm"><Input label="Workspace name" defaultValue="Northstar product" /><Input label="Reply-to address" defaultValue="team@northstar.example" /></View><View justify="end" orientation="horizontal" padding={false}><Button type="button">Discard</Button><Button emphasis="primary" type="button">Save changes</Button></View></View></main></div></View>; }`,
  "cad-application-shell": (docs) => `${header("Gearbox assembly", docs)}
export function App() { return <View depth={0} border="border" gap="none" padding={false}><Header children={<View orientation="horizontal" padding={false}><Documentation /><Button emphasis="primary" type="button">Export drawing</Button></View>} /><div style={{ display: 'grid', gridTemplateColumns: '4rem minmax(0, 1fr) 18rem', minHeight: '48rem' }}><View depth={0} border="border" gap="sm"><Button aria-label="Select tool" square type="button">↖</Button><Button aria-label="Sketch tool" square type="button">◇</Button><Button aria-label="Extrude tool" square type="button">⇧</Button><Button aria-label="Inspect tool" square type="button">⌕</Button></View><main style={{ padding: '1rem' }}><View aria-label="Three-dimensional assembly canvas" border="border" depth={-1} padding={false} style={{ height: '100%' }}><div style={{ alignItems: 'center', display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', justifyContent: 'center' }}><Text as="strong" size="lg">◉</Text><Text as="strong" size="lg">╲╱</Text><Text emphasis="secondary">Front orthographic · 1:1</Text></div></View></main><View depth={0} border="border" gap="md"><Text as="h2" size="md">Assembly tree</Text><List gap="md" items={[{ id: 'gearbox-housing', label: 'Gearbox housing', subtitle: 'Visible · locked' }, { id: 'output-shaft', label: 'Output shaft', subtitle: 'Visible · selected' }, { id: 'bearing-set', label: 'Bearing set', subtitle: 'Visible' }]} /><Text as="h2" size="md">Properties</Text><List gap="md" items={[{ id: 'material', label: 'Material', subtitle: 'Stainless steel' }, { id: 'mass', label: 'Mass', subtitle: '4.28 kg' }]} /></View></div></View>; }`,
  "company-wiki-editor": (docs) => `${header("Engineering handbook", docs)}
export function App() { return <View depth={0} border="border" gap="none" padding={false}><Header children={<View orientation="horizontal" padding={false}><Documentation /><Button emphasis="primary" type="button">Publish</Button></View>} /><div style={{ display: 'grid', gridTemplateColumns: '17rem minmax(0, 1fr) 15rem', minHeight: '48rem' }}><View depth={0} border="border" gap="sm"><Input aria-label="Search handbook" placeholder="Search handbook" size="sm" /><Tree aria-label="Handbook pages" expandedIds={['guides']} items={[{ id: 'start', label: 'Getting started' }, { id: 'guides', label: 'Guides', children: [{ id: 'deploy', label: 'Deployments' }, { id: 'access', label: 'Access requests' }] }, { id: 'decisions', label: 'Decisions' }]} selectedId="deploy" /></View><main style={{ padding: '2rem' }}><View gap="lg" padding={false}><View gap="xs" padding={false}><Text as="h2" size="lg">Deployment guide</Text><Text emphasis="secondary">Edited by Maya Chen · Updated today</Text></View><Textarea aria-label="Deployment guide body" defaultValue={'# Before you deploy\\n\\nConfirm the release owner, validate the change list, and announce the window in #shipping.\\n\\n## Rollback\\n\\nKeep the previous build available until the post-deploy check is complete.'} rows={16} /><Button type="button">Preview changes</Button></View></main><View depth={0} border="border" gap="sm"><Text as="h2" size="sm">On this page</Text><List gap="sm" items={[{ id: 'before-you-deploy', label: 'Before you deploy' }, { id: 'rollback', label: 'Rollback' }]} /><Text as="h2" size="sm">Page metadata</Text><List gap="sm" items={[{ id: 'owner', label: 'Owner', subtitle: 'Platform team' }, { id: 'status', label: 'Status', subtitle: 'Verified' }]} /></View></div></View>; }`,
  "crm-customer-wizard": (docs) => `${header("Add customer", docs)}
export function App() { return <main style={{ margin: '0 auto', maxWidth: '64rem', padding: '3rem 1rem' }} aria-label="Customer creation wizard"><View gap="xl" padding={false}><View gap="sm" padding={false}><View justify="between" orientation="horizontal" padding={false}><View gap="xs" padding={false}><Text as="h1" size="lg">Add customer</Text><Text emphasis="secondary">Create a new account record for the sales team.</Text></View><Documentation /></View><Progress aria-label="Wizard completion" label="Step 1 of 4" showValue value={25} /><Navigation aria-label="Customer creation steps" activeId="details" variant="underline-tabs" items={[{ id: 'details', label: '1. Details' }, { id: 'contacts', label: '2. Contacts' }, { id: 'owner', label: '3. Ownership' }, { id: 'review', label: '4. Review' }]} /></View><div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'minmax(0, 1fr) 18rem' }}><View depth={0} border="border" gap="lg"><Text as="h2" size="md">Customer details</Text><Input label="Company name" defaultValue="Northstar Labs" /><Input label="Website" defaultValue="northstar.example" /><Select label="Customer segment" defaultValue="growth" items={[{ value: 'startup', label: 'Startup' }, { value: 'growth', label: 'Growth' }, { value: 'enterprise', label: 'Enterprise' }]} /><View justify="end" orientation="horizontal" padding={false}><Button type="button">Save draft</Button><Button emphasis="primary" type="button">Continue to contacts</Button></View></View><View depth={0} border="border" gap="sm"><Text as="h2" size="md">Account context</Text><List gap="sm" items={[{ id: 'lead-source', label: 'Lead source', subtitle: 'Product demo' }, { id: 'territory', label: 'Territory', subtitle: 'North America east' }, { id: 'suggested-owner', label: 'Suggested owner', subtitle: 'Maya Chen' }]} /></View></div></View></main>; }`,
  "email-client": (docs) => `${header("Inbox", docs)}
export function App() { return <View depth={0} border="border" gap="none" padding={false}><Header children={<Button emphasis="primary" type="button">Compose</Button>} /><div style={{ display: 'grid', gridTemplateColumns: '13rem 21rem minmax(0, 1fr)', minHeight: '48rem' }}><View depth={0} border="border" gap="md"><Navigation aria-label="Mailboxes" activeId="inbox" orientation="vertical" items={[{ id: 'inbox', label: 'Inbox' }, { id: 'starred', label: 'Starred' }, { id: 'sent', label: 'Sent' }, { id: 'archive', label: 'Archive' }]} /><Documentation /></View><View depth={0} border="border" gap="sm"><Input aria-label="Search messages" placeholder="Search messages" size="sm" /><List gap="sm" items={[{ id: 'maya-chen', label: 'Maya Chen', subtitle: 'Launch timeline · 10:42', active: true }, { id: 'riley-park', label: 'Riley Park', subtitle: 'Customer call follow-up · 09:18' }, { id: 'design-operations', label: 'Design operations', subtitle: 'Research notes · Yesterday' }]} /></View><main style={{ padding: '2rem' }}><View gap="lg" padding={false}><View gap="sm" padding={false}><Text as="h2" size="lg">Launch timeline</Text><View align="center" orientation="horizontal" padding={false}><Avatar alt="Maya Chen" fallback="MC" /><View gap="none" padding={false}><Text>Maya Chen</Text><Text emphasis="secondary" size="sm">to Product team · 10:42</Text></View></View></View><Text>Hi team, we have confirmed the release window for next Thursday. Please add final notes before Wednesday afternoon.</Text><View depth={0} border="border" gap="sm"><Textarea aria-label="Reply to Maya Chen" placeholder="Write a reply…" rows={4} /><View justify="end" orientation="horizontal" padding={false}><Button emphasis="primary" type="button">Send reply</Button></View></View></View></main></div></View>; }`,
  "issue-tracking-workspace": (docs) => `${header("Atlas · Sprint 18", docs)}
const columns = [{ title: 'Todo', cards: ['ENG-142 Improve empty states', 'ENG-155 Review billing copy'] }, { title: 'In progress', cards: ['ENG-149 Keyboard navigation', 'ENG-151 Event stream retry'] }, { title: 'Ready for review', cards: ['ENG-137 New project shell'] }];
export function App() { return <View depth={0} border="border" gap="none" padding={false}><Header children={<Button emphasis="primary" type="button">New issue</Button>} /><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 20rem', minHeight: '48rem' }}><main style={{ padding: '1rem' }}><View gap="md" padding={false}><View justify="between" orientation="horizontal" padding={false}><Input aria-label="Filter issues" placeholder="Filter issues" size="sm" /><Documentation /></View><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>{columns.map((column) => <View depth={0} key={column.title} border="border" gap="sm"><Text as="h2" size="sm">{column.title}</Text>{column.cards.map((card) => <View border="none" key={card} depth={1} gap="xs"><Text as="strong" size="sm">{card}</Text><Badge emphasis="secondary" size="sm">Product</Badge></View>)}</View>)}</div></View></main><View depth={0} border="border" gap="md"><Text as="h2" size="md">ENG-149</Text><Text as="strong">Keyboard navigation</Text><Badge emphasis="secondary" size="sm">In progress</Badge><Text emphasis="secondary">Make the project switcher usable without a pointer.</Text><List gap="md" items={[{ id: 'assignee', label: 'Assignee', subtitle: 'Maya Chen' }, { id: 'priority', label: 'Priority', subtitle: 'High' }]} /></View></div></View>; }`,
  "online-payments-dashboard": (docs) => `${header("Payments overview", docs)}
export function App() { return <View depth={0} border="border" gap="none" padding={false}><Header children={<Button emphasis="primary" type="button">Create payment link</Button>} /><main style={{ padding: '1.5rem' }}><View gap="lg" padding={false}><View gap="sm" orientation="horizontal" padding={false}><View depth={0} border="border" style={{ flex: 1 }}><Stat label="Available balance" value="$24,820.00" /></View><View depth={0} border="border" style={{ flex: 1 }}><Stat label="Pending payout" value="$8,420.00" /></View><View depth={0} border="border" style={{ flex: 1 }}><Stat label="Successful payments" value="96.8%" /></View></View><View depth={0} border="border" gap="sm"><View justify="between" orientation="horizontal" padding={false}><Text as="h2" size="md">Recent transactions</Text><Documentation /></View><Table dividers columns={[{ key: 'customer', header: 'Customer' }, { key: 'amount', header: 'Amount' }, { key: 'status', header: 'Status' }]} rows={[{ customer: 'Northstar Labs', amount: '$2,400.00', status: 'Succeeded' }, { customer: 'Orbit systems', amount: '$860.00', status: 'Pending' }, { customer: 'River & co.', amount: '$190.00', status: 'Succeeded' }]} /></View><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}><View depth={0} border="border" gap="sm"><Text as="h2" size="md">Next payout</Text><Text as="strong" size="lg">$8,420.00</Text><Timeline aria-label="Payout status" items={[{ id: 'processing', title: 'Processing complete' }, { id: 'arrival', title: 'Scheduled for bank arrival' }]} /></View><View depth={0} border="border" gap="sm"><Text as="h2" size="md">Risk overview</Text><Badge color="warning" size="sm">2 payments need review</Badge><Text emphasis="secondary">No chargebacks this month.</Text><Button type="button">Review payments</Button></View></div></View></main></View>; }`,
  "web-traffic-dashboard": (docs) => `${header("Traffic overview", docs)}
export function App() { return <View depth={0} border="border" gap="none" padding={false}><Header children={<Documentation />} /><main style={{ padding: '1.5rem' }}><View gap="lg" padding={false}><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}><View depth={0} border="border"><Stat label="Visitors" value="48,221" /></View><View depth={0} border="border"><Stat label="Qualified visits" value="14,092" /></View><View depth={0} border="border"><Stat label="Conversion rate" value="4.8%" /></View><View depth={0} border="border"><Stat label="Avg. engagement" value="2m 18s" /></View></div><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(18rem, 1fr)' }}><View depth={0} border="border" gap="md"><Text as="h2" size="md">Traffic trend</Text><div aria-label="Traffic trend chart" style={{ alignItems: 'end', display: 'flex', gap: '0.75rem', height: '13rem' }}>{[42, 68, 54, 86, 72, 94, 80, 110, 98, 126, 117, 140].map((height, index) => <div key={index} style={{ background: 'var(--dn-color-fill-primary)', flex: 1, height: height + 'px' }} />)}</div><Text emphasis="secondary" size="sm">Visitors are up 18% from the previous period.</Text></View><View depth={0} border="border" gap="sm"><Text as="h2" size="md">Top referrers</Text><Progress label="Organic search" showValue value={72} /><Progress label="Direct" showValue value={44} /><Progress label="Partner sites" showValue value={23} /><Progress label="Email" showValue value={18} /></View></div><div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}><View depth={0} border="border" gap="sm"><Text as="h2" size="md">Highest-converting pages</Text><List gap="sm" items={[{ id: 'pricing', label: '/pricing', subtitle: '8.2% conversion rate' }, { id: 'customers-atlas', label: '/customers/atlas', subtitle: '6.8% conversion rate' }]} /></View><View depth={0} border="border" gap="sm"><Text as="h2" size="md">Recent activity</Text><Timeline aria-label="Analytics activity" items={[{ id: 'campaign', title: 'Campaign launch attributed 1,203 visits' }, { id: 'report', title: 'Weekly report shared with the team' }]} /></View></div></View></main></View>; }`,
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
