import { Button, ChatInput, Select } from "density-ui/react";
import { GitBranch, Mic, Plus } from "lucide-react";

const branchItems = [
  {
    value: "main",
    label: (
      <span
        style={{ alignItems: "center", display: "inline-flex", gap: "0.25rem" }}
      >
        <GitBranch aria-hidden="true" size={14} strokeWidth={1.75} />
        main
      </span>
    ),
  },
  {
    value: "alpha",
    label: (
      <span
        style={{ alignItems: "center", display: "inline-flex", gap: "0.25rem" }}
      >
        <GitBranch aria-hidden="true" size={14} strokeWidth={1.75} />
        alpha-launch
      </span>
    ),
  },
  {
    value: "docs",
    label: (
      <span
        style={{ alignItems: "center", display: "inline-flex", gap: "0.25rem" }}
      >
        <GitBranch aria-hidden="true" size={14} strokeWidth={1.75} />
        docs-refresh
      </span>
    ),
  },
];

export default function ChatInputExample() {
  return (
    <form
      aria-label="Chat composer"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <ChatInput
        aria-label="Message"
        defaultValue="Turn this into a launch checklist"
        childrenStart={
          <div
            style={{
              alignItems: "center",
              display: "flex",
              flexWrap: "nowrap",
              gap: "0.375rem",
            }}
          >
            <Select
              aria-label="Branch"
              defaultValue="main"
              appearance="filled"
              emphasis="secondary"
              items={branchItems}
              size="sm"
            />
            <Select
              aria-label="Model"
              defaultValue="sonnet"
              items={[
                { value: "sonnet", label: "Sonnet" },
                { value: "opus", label: "Opus" },
                { value: "haiku", label: "Haiku" },
              ]}
              size="sm"
            />
            <Button
              aria-label="Add attachment"
              appearance="ghost"
              emphasis="primary"
              size="sm"
              square
              type="button"
            >
              <Plus aria-hidden="true" size={16} strokeWidth={1.75} />
            </Button>
          </div>
        }
        childrenEnd={
          <Button
            aria-label="Start voice input"
            appearance="ghost"
            emphasis="primary"
            size="sm"
            square
            type="button"
          >
            <Mic aria-hidden="true" size={16} strokeWidth={1.75} />
          </Button>
        }
      />
    </form>
  );
}
