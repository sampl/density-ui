# AI chat

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
  Grouped workspace navigation, a scrolling transcript with 24 sample messages and surface-matched edge fades, a composer below the transcript, and a notebook preview with Launch plan, Notes, and Files tabs plus a new-tab button.

## User experience

- Launch plan is the fixed selected tab. Its body offers Browser tab, Terminal, Side chat, Page, Artifact, Files, and Slides as illustrative add-view controls.
- Each option has a raised rounded surface and a secondary icon. The stack stays centered within the sidebar with a capped width; short sidebars scroll the full stack.
- The conversation and notebook share the remaining width equally by default; saved pane widths continue to take priority.
- The notebook tab strip uses a base surface and meets the document without a border or gap. Tabs retain their content widths and normal internal padding so icons and the selected label fit beside the close control. The surrounding strip supplies the outer inset.
- An icon in the chat header shows where to share the conversation.
- The sidebar keeps actions in the header without a divider below the actions, scrolls 16 sample chats in three groups, and shows a Karl Lagerfeld settings row in the footer.
- The transcript stays between the chat toolbar and composer. Its ScrollArea starts at the latest message and offers Return to bottom after scrolling away. The composer stays in normal flow without hiding message content.
- Composer controls start with attachment, then environment, branch, and model pickers, wrapping as space narrows.
- Environment defaults to Local and can switch to Cloud with a matching icon; this selection is local preview state without execution or persistence.
- All three pickers use a ghost appearance and tertiary emphasis, and the model list represents public offerings from Anthropic, OpenAI, and Google.
- The smallest supported context meter appears before the microphone and Send, showing sample usage on hover or keyboard focus.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **AI chat**. Shell columns, sidebar shrink limits, and chat-item indentation. Chat and notebook pane bounds, scrolling, and notebook border. Transcript reading width and spacing, plus the native composer form’s centered width and padding, and the add-view stack’s capped width and safe vertical centering.
