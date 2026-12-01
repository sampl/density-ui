# Document editor

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A visual document workspace uses Windows window controls with a clear top bar and a centered filename button before the caption buttons.
- Its trailing chevron is illustrative and opens no menu.
- An editing toolbar sits above a project brief with headings, prose, and lists.
- Horizontal and vertical rulers use a lighter recessed surface around one deeper scroll container shared by the paper and two annotation threads with three comments; replies are inset beneath the first message in each thread, and quoted passages use a larger inset label with a left border.
- The paper uses a raised surface above the recessed canvas.
- The paper and annotations center together when space permits and overflow from a reachable left edge on narrow canvases.
- Generous inner paper padding and an outer surround separate the content, annotations, and canvas edges; the header, rulers, and footer stay outside the scroll area.
- Formatting tools stay in one horizontal scrolling row with edge fades instead of wrapping; the outlined secondary mode picker stays fixed at the right.
- Individual formatting toggles work independently, while alignment toggles keep one selection.
- Mode options show matching icons.
- The paragraph style picker offers Normal, three heading levels, Quote, and Small text; the font menu lists Arial, Georgia, Times New Roman, and Courier New, with standard sizes from 8 to 72.
- Formatting, paragraph style, font family, font size, mode, and the compact footer zoom range keep their values in session state; they do not change the document.
- Clipboard, insertion, formatting, editing, and collaboration controls remain illustrative.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Document editor**: Compact footer zoom range width, fixed annotation column width, expanded canvas surround, enlarged inner paper padding beyond View’s largest padding prop, and quote wrapper alignment that clears Content’s centered outer margin and inset.
