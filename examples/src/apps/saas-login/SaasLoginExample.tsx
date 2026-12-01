import {
  AreaChart,
  Button,
  Heading,
  Input,
  Text,
  Pagination,
  Separator,
  View,
} from "density-ui/react";
import { useId } from "react";
import { StudioMark } from "../StudioMark";
import "./saas-login.css";
import "../example-app-root.css";

// Facebook and GitHub paths come from Simple Icons (CC0).
// https://github.com/simple-icons/simple-icons/tree/develop/icons
const providers = [
  {
    name: "Google",
    // https://commons.wikimedia.org/wiki/File:Google_%22G%22_logo.svg
    icon: (
      <>
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </>
    ),
  },
  {
    name: "Microsoft",
    icon: (
      <>
        <path fill="#F25022" d="M1 1h10v10H1z" />
        <path fill="#7FBA00" d="M13 1h10v10H13z" />
        <path fill="#00A4EF" d="M1 13h10v10H1z" />
        <path fill="#FFB900" d="M13 13h10v10H13z" />
      </>
    ),
  },
  {
    name: "Facebook",
    icon: (
      <>
        <circle cx="12" cy="12.044" r="12" fill="white" />
        <path
          fill="#0866FF"
          d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
        />
      </>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    ),
  },
];

const workspaceActivity = [
  { x: "Jun 1", y: 34 },
  { x: "Jun 2", y: 40 },
  { x: "Jun 3", y: 37 },
  { x: "Jun 4", y: 46 },
  { x: "Jun 5", y: 49 },
  { x: "Jun 6", y: 44 },
  { x: "Jun 7", y: 53 },
  { x: "Jun 8", y: 56 },
  { x: "Jun 9", y: 54 },
  { x: "Jun 10", y: 63 },
  { x: "Jun 11", y: 61 },
  { x: "Jun 12", y: 70 },
];

function PreviewLink({ children }: { children: string }) {
  return (
    <a href="#" onClick={(event) => event.preventDefault()}>
      <Text size="sm">{children}</Text>
    </a>
  );
}

export default function SaasLoginExample() {
  const loginHeadingId = useId();
  const overviewHeadingId = useId();

  return (
    <View
      role="region"
      aria-label="SaaS login example"
      className="example-app-root saas-login"
      overflow="auto"
      border="border"
      depth={0}
      padding={false}
      gap="none"
    >
      <View
        className="saas-login-columns"
        columns={["fill", "fill"]}
        layout="grid"
        gap="none"
        padding={false}
      >
        <View
          className="saas-login-auth"
          depth={0}
          gap="2xl"
          justify="between"
          padding={false}
        >
          <StudioMark label="Northstar" />

          <View
            role="form"
            aria-labelledby={loginHeadingId}
            className="saas-login-form"
            padding={false}
          >
            <Heading
              title={
                <Text as="h1" id={loginHeadingId} title>
                  Welcome back
                </Text>
              }
              size="3xl"
              padding={false}
            />

            <View className="saas-login-credentials" gap="md" padding={false}>
              <View gap="xl" padding={false}>
                <Input
                  label="Email"
                  type="email"
                  autoComplete="username"
                  placeholder="you@example.com"
                  size="lg"
                  value=""
                  readOnly
                />
                <Input
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  size="lg"
                  value=""
                  readOnly
                />
              </View>
              <Button
                className="saas-login-submit"
                type="button"
                size="xl"
                emphasis="primary"
              >
                Log in
              </Button>
            </View>

            <View
              className="saas-login-divider"
              orientation="horizontal"
              align="center"
              gap="sm"
              padding={false}
            >
              <Separator />
              <Text size="sm" emphasis="tertiary" wrap={false}>
                Or continue with
              </Text>
              <Separator />
            </View>

            <View gap="sm" padding={false}>
              <View layout="grid" columns={2} gap="sm" padding={false}>
                {providers.map(({ name, icon }) => (
                  <Button
                    key={name}
                    type="button"
                    size="xl"
                    appearance="outline"
                    emphasis="primary"
                    aria-label={`Continue with ${name}`}
                  >
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 24 24"
                      width={16}
                      height={16}
                      fill="currentColor"
                    >
                      {icon}
                    </svg>
                    {name}
                  </Button>
                ))}
              </View>
              <Button
                type="button"
                size="xl"
                appearance="outline"
                emphasis="primary"
              >
                Log in with SSO
              </Button>
            </View>

            <View
              orientation="horizontal"
              align="center"
              justify="between"
              gap="xs"
              wrap
              padding={false}
            >
              <PreviewLink>Create account</PreviewLink>
              <PreviewLink>Forgot password?</PreviewLink>
            </View>
          </View>

          <View
            role="contentinfo"
            className="saas-login-footer"
            columns={["fill", "auto"]}
            layout="grid"
            emphasis="tertiary"
            align="center"
            gap="sm"
            padding={false}
          >
            <Text size="sm">© 2026 Northstar</Text>
            <View
              orientation="horizontal"
              align="center"
              gap="md"
              padding={false}
            >
              <PreviewLink>Privacy</PreviewLink>
              <PreviewLink>Terms</PreviewLink>
            </View>
          </View>
        </View>

        <View
          role="region"
          aria-labelledby={overviewHeadingId}
          className="saas-login-preview"
          border="inline-start"
          depth={-1}
          align="center"
          justify="center"
          padding={false}
        >
          <View className="saas-login-overview" padding={false}>
            <Heading
              title={
                <Text as="h2" id={overviewHeadingId} title>
                  Track, manage, and provision new resources
                </Text>
              }
              size="3xl"
              padding={false}
            />
            <AreaChart
              aria-label="Active workspaces over 12 days in June"
              data={workspaceActivity}
              height={160}
              yDomain="data"
              padding={false}
            />
            <View
              layout="grid"
              columns={["max-content"]}
              justify="center"
              padding={false}
            >
              <Pagination
                page={1}
                totalPages={4}
                onPageChange={() => {}}
                paginationStyle="numberList"
                size="sm"
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
