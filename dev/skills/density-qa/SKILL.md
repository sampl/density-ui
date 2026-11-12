---
name: density-qa
description: Review Density UI's source for code and architecture quality.
metadata:
  internal: true
---

# Density maintainer QA

Please do a QA pass at the Density code and report findings to me.

Things to check:

### Theme


### CSS core


### Components


### Examples

- Check to make sure styles in examples are defined in the same way, ie either via css modules or inline in a css style tag (which one?)

- Ensure we have lint rules to encourage examples use idiomatic component props rather than custom styling

Confirm with me the user whether we should start reviewing examples for custom styling to remove. If I say yes:
- Use linters to find custom styling in examples.
- Work with me to review each one-by-one to decide if it's worth a custom style. 
  - If it is worth a custom style, add a comment to prevent the linter from catching it along with an explanation from me (the human user).
  - If it's not, we should either remove it or extend the component's API to support the different option. Make a suggestion to me, and if you suggest a component API change, suggest what it would be called.
- While working on finding custom styles, please queue up a batch of style findings and report them to me. Keep a round-robin list of sub-agents working on fixing the styles so we're never blocked on waiting for an agent to finish their work. That way you and I can quickly review the proposals, make decisions, and I can review agent work--just regularly keep me updated with a table list of what's been proposed and the status of each sub-agents work on the answer.
