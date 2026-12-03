// @vitest-environment jsdom
// cspell:ignore Protolang accorgersi svolta prenotare biglietto grazie Treccani raccontami giornata Italiano comunque riuscire
import "../../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import ProtoLangExample from "./ProtoLangExample";

test("keeps the toolbar and sidebar outside the scrollable study pane", () => {
  render(<ProtoLangExample />);

  const header = within(
    screen.getByRole("banner", { name: "Protolang header" }),
  );
  expect(header.getByText("Protolang")).toBeTruthy();
  expect(header.queryByText("EN → IT")).toBeNull();
  expect(header.getByText("B1")).toBeTruthy();
  expect(header.getByRole("button", { name: "Italian" })).toBeTruthy();
  expect(header.getByText("12")).toBeTruthy();
  expect(header.getByText("day streak")).toBeTruthy();
  expect(screen.queryByText("Best 18 days")).toBeNull();

  const studyContent = screen.getByRole("main", { name: "Study content" });
  const studyViewport = studyContent.querySelector(
    ".dn-base-ui-scroll-area-viewport",
  );
  expect(
    studyViewport?.contains(
      screen.getByRole("region", { name: "Quick review" }),
    ),
  ).toBe(true);
  expect(
    studyContent.contains(
      screen.getByRole("banner", { name: "Protolang header" }),
    ),
  ).toBe(false);
  expect(
    studyContent.contains(
      screen.getByRole("navigation", { name: "Study tools" }),
    ),
  ).toBe(false);
  expect(header.getByText("Elo")).toBeTruthy();
  expect(header.getByText("1,284")).toBeTruthy();

  expect(screen.getAllByRole("button", { name: "Overview" })).toHaveLength(1);
  expect(screen.getAllByRole("button", { name: "Flashcards" })).toHaveLength(1);
  expect(screen.queryByText("English speaker")).toBeNull();
  expect(screen.queryByText("Italian workspace")).toBeNull();
});

test("uses navigation items with the review count in the trailing slot", () => {
  render(<ProtoLangExample />);

  const navigation = screen.getByRole("navigation", { name: "Study tools" });
  expect(navigation.tagName).toBe("NAV");
  expect(within(navigation).getByRole("list")).toBeTruthy();
  const overview = within(navigation).getByRole("button", { name: "Overview" });
  const flashcards = within(navigation).getByRole("button", {
    name: "Flashcards",
  });
  expect(overview.getAttribute("aria-current")).toBe("page");
  expect(
    flashcards.querySelector(".dn-base-ui-navigation-end")?.textContent,
  ).toBe("3");
  expect(
    flashcards.querySelector(".dn-base-ui-navigation-start svg"),
  ).toBeTruthy();
  fireEvent.click(flashcards);
  expect(overview.getAttribute("aria-current")).toBe("page");
  expect(flashcards.hasAttribute("aria-current")).toBe(false);
});

test("reveals translations and finishes a quick review", () => {
  render(<ProtoLangExample />);

  const review = within(screen.getByRole("region", { name: "Quick review" }));
  expect(review.getByText("accorgersi")).toBeTruthy();
  expect(review.queryByText("to notice")).toBeNull();

  fireEvent.click(review.getByRole("button", { name: "Reveal answer" }));
  expect(review.getByText("to notice")).toBeTruthy();
  fireEvent.click(review.getByRole("button", { name: "Again" }));
  expect(review.getByText("la svolta")).toBeTruthy();

  for (const word of ["la svolta", "prenotare", "accorgersi"]) {
    expect(review.getByText(word)).toBeTruthy();
    fireEvent.click(review.getByRole("button", { name: "Reveal answer" }));
    fireEvent.click(review.getByRole("button", { name: "Got it" }));
  }

  expect(review.getByText("Review complete")).toBeTruthy();
  fireEvent.click(review.getByRole("button", { name: "Review again" }));
  expect(review.getByText("accorgersi")).toBeTruthy();
});

test("pages through recent vocabulary and practices a word from the next page", () => {
  render(<ProtoLangExample />);

  const vocabulary = within(
    screen.getByRole("region", { name: "Recent vocabulary" }),
  );
  const previous = vocabulary.getByRole("button", { name: "Previous page" });
  const next = vocabulary.getByRole("button", { name: "Next page" });
  expect(previous.hasAttribute("disabled")).toBe(true);
  expect(vocabulary.getByText("Page 1 of 2")).toBeTruthy();
  expect(vocabulary.getByText("accorgersi")).toBeTruthy();
  expect(vocabulary.queryByText("riuscire")).toBeNull();

  fireEvent.click(next);
  expect(next.hasAttribute("disabled")).toBe(true);
  expect(vocabulary.getByText("Page 2 of 2")).toBeTruthy();
  expect(vocabulary.queryByText("accorgersi")).toBeNull();
  fireEvent.click(
    vocabulary.getByRole("button", { name: "Practice riuscire" }),
  );
  expect(
    within(screen.getByRole("region", { name: "Quick review" })).getByText(
      "riuscire",
    ),
  ).toBeTruthy();

  fireEvent.click(previous);
  expect(vocabulary.getByText("Page 1 of 2")).toBeTruthy();
  expect(vocabulary.getByText("accorgersi")).toBeTruthy();
});

test("practices a vocabulary word within the existing review queue", () => {
  render(<ProtoLangExample />);

  const reviewRegion = screen.getByRole("region", { name: "Quick review" });
  const review = within(reviewRegion);
  const scrollIntoView = vi.fn();
  Object.defineProperty(reviewRegion, "scrollIntoView", {
    value: scrollIntoView,
  });
  const vocabulary = within(
    screen.getByRole("region", { name: "Recent vocabulary" }),
  );

  fireEvent.click(review.getByRole("button", { name: "Reveal answer" }));
  fireEvent.click(
    vocabulary.getByRole("button", { name: "Practice comunque" }),
  );

  expect(document.activeElement).toBe(reviewRegion);
  expect(scrollIntoView).toHaveBeenCalledWith({
    block: "nearest",
    container: "nearest",
  });
  expect(review.getByText("comunque")).toBeTruthy();
  expect(review.getByText("4 due")).toBeTruthy();
  expect(review.queryByText("anyway")).toBeNull();
  fireEvent.click(review.getByRole("button", { name: "Reveal answer" }));
  expect(review.getByText("anyway")).toBeTruthy();
  fireEvent.click(review.getByRole("button", { name: "Got it" }));
  expect(review.getByText("accorgersi")).toBeTruthy();

  fireEvent.click(
    vocabulary.getByRole("button", { name: "Practice prenotare" }),
  );
  expect(review.getByText("prenotare")).toBeTruthy();
  expect(review.getByText("3 due")).toBeTruthy();
  fireEvent.click(review.getByRole("button", { name: "Reveal answer" }));
  fireEvent.click(review.getByRole("button", { name: "Again" }));
  expect(review.getByText("accorgersi")).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Overview", current: "page" }),
  ).toBeTruthy();
});

test("keeps the sidebar on Overview and leaves quick review in place", () => {
  render(<ProtoLangExample />);
  const navigation = within(
    screen.getByRole("navigation", { name: "Study tools" }),
  );

  for (const name of [
    "Voice chat",
    "Flashcards",
    "Text chat",
    "Live meetups",
    "Dictionaries",
    "Media",
  ]) {
    fireEvent.click(navigation.getByRole("button", { name }));
  }
  expect(
    navigation.getByRole("button", { name: "Overview", current: "page" }),
  ).toBeTruthy();
  expect(screen.queryByRole("region", { name: "Voice chat" })).toBeNull();
  expect(screen.getByRole("region", { name: "Quick review" })).toBeTruthy();
  expect(screen.getByRole("region", { name: "Study history" })).toBeTruthy();
});

test("a text practice reply stays local and reveals the next prompt", () => {
  render(<ProtoLangExample />);

  fireEvent.click(screen.getByRole("button", { name: "Resume lesson" }));
  expect(screen.getByRole("region", { name: "Quick review" })).toBeTruthy();
  const chat = within(screen.getByRole("region", { name: "Text chat" }));
  const reply = chat.getByRole("textbox", { name: "Reply in Italian" });
  expect(chat.queryByText("One way or round trip?")).toBeNull();

  fireEvent.change(reply, { target: { value: "Un biglietto per Roma" } });
  fireEvent.click(chat.getByRole("button", { name: "Send reply" }));

  expect(chat.getByText("Un biglietto per Roma")).toBeTruthy();
  expect(chat.getByText("One way or round trip?")).toBeTruthy();
});

test("offers a compact Italian practice chat below quick review", () => {
  render(<ProtoLangExample />);

  const review = screen.getByRole("region", { name: "Quick review" });
  const practice = screen.getByRole("region", { name: "Practice chat" });
  expect(review.nextElementSibling).toBe(practice);

  const chat = within(practice);
  expect(chat.queryByText("Italian practice agent")).toBeNull();
  const message = chat.getByRole("textbox", { name: "Message in Italian" });
  expect(message.getAttribute("placeholder")).toBe("Ciao! Come va?");
  const send = chat.getByRole("button", { name: "Send message" });

  fireEvent.click(send);
  expect(chat.queryByText("Bene, grazie! E tu?")).toBeNull();
  fireEvent.change(message, { target: { value: "Ciao! Come va?" } });
  fireEvent.click(send);

  expect(chat.getByText("Ciao! Come va?")).toBeTruthy();
  expect(chat.getByText("Bene, grazie! E tu?")).toBeTruthy();
  expect((message as HTMLTextAreaElement).value).toBe("");

  fireEvent.change(message, { target: { value: "Bene!" } });
  fireEvent.click(send);
  expect(chat.getByText("Raccontami della tua giornata.")).toBeTruthy();
  expect(chat.queryByText("Bene, grazie! E tu?")).toBeNull();
});

test("changes the practice language and previews voice controls locally", async () => {
  const user = userEvent.setup();
  render(<ProtoLangExample />);
  const chat = within(screen.getByRole("region", { name: "Practice chat" }));
  const language = chat.getByRole("combobox", { name: "Practice language" });
  expect(language.textContent).toBe("Italiano");

  const preview = chat.getByRole("button", { name: "Preview voice chat" });
  const voiceInput = chat.getByRole("button", { name: "Try voice input" });
  const send = chat.getByRole("button", { name: "Send message" });
  expect(chat.getAllByRole("button")).toEqual([preview, voiceInput, send]);

  await user.click(language);
  await user.click(screen.getByRole("option", { name: "English" }));
  const message = chat.getByRole("textbox", { name: "Message in English" });
  expect(message.getAttribute("placeholder")).toBe("Hi! How are you?");

  await user.click(preview);
  expect(preview.getAttribute("aria-pressed")).toBe("true");
  expect(chat.getByRole("status").textContent).toContain(
    "I’m well, thanks! And you?",
  );
  await user.click(voiceInput);
  expect((message as HTMLTextAreaElement).value).toBe("Hi! How are you?");
  await user.click(send);
  expect(
    chat.getByText("I’m well, thanks! And you?").getAttribute("lang"),
  ).toBe("en");
  expect(preview.getAttribute("aria-pressed")).toBe("false");
});

test("separates reading resources from live and recorded video links", () => {
  render(<ProtoLangExample />);

  const library = within(screen.getByRole("region", { name: "Library" }));
  expect(
    library
      .getByRole("link", { name: "Dictionary Treccani" })
      .getAttribute("href"),
  ).toBe("https://www.treccani.it/vocabolario/");
  expect(
    library
      .getByRole("link", { name: "Read the news Rai News" })
      .getAttribute("href"),
  ).toBe("https://www.rainews.it/");

  const media = within(screen.getByRole("region", { name: "Media" }));
  const live = media.getByRole("link", {
    name: "Watch Italian live news Rai News 24 on RaiPlay",
  });
  const youtube = media.getByRole("link", {
    name: "Watch Italian YouTube Easy Italian",
  });
  expect(live.getAttribute("href")).toBe(
    "https://www.raiplay.it/dirette/rainews24",
  );
  expect(youtube.getAttribute("href")).toBe(
    "https://www.youtube.com/channel/UChpDG_WQkf_2tgLUr9xTR0g",
  );
  expect(live.querySelector("img")?.getAttribute("src")).toBeTruthy();
  expect(youtube.querySelector("img")?.getAttribute("src")).toBeTruthy();
});

test("keeps Resume lesson in the greeting and separates the skill meter from study history", () => {
  render(<ProtoLangExample />);

  const greeting = within(
    screen.getByRole("region", { name: "Study overview" }),
  );
  expect(greeting.getByRole("heading", { name: "Ciao, Alex!" })).toBeTruthy();
  expect(greeting.getByRole("button", { name: "Resume lesson" })).toBeTruthy();
  expect(greeting.queryByText("day streak")).toBeNull();
  expect(screen.getAllByText("day streak")).toHaveLength(1);
  expect(
    within(screen.getByRole("region", { name: "Language progress" })).getByText(
      "B1",
    ),
  ).toBeTruthy();
  const history = within(screen.getByRole("region", { name: "Study history" }));
  const heatmap = history.getByRole("img", {
    name: "Study frequency over 90 days",
  });
  const studyDays = heatmap.querySelectorAll('[data-dn-chart-mark="heatmap"]');
  expect(studyDays).toHaveLength(90);
  expect(
    new Set(Array.from(studyDays, (day) => day.getAttribute("x"))).size,
  ).toBe(13);
  expect(
    new Set(Array.from(studyDays, (day) => day.getAttribute("y"))).size,
  ).toBe(7);
  const heatmapFrame = heatmap.closest("[data-dn-chart-color]");
  expect(heatmapFrame?.getAttribute("data-dn-chart-color")).toBe("chart-1");
  expect(heatmapFrame?.getAttribute("data-dn-size")).toBe("sm");
  expect(heatmap.querySelector("[data-dn-chart-color]")).toBeNull();
  expect(history.queryByText("12")).toBeNull();

  const skills = within(screen.getByRole("region", { name: "Skill balance" }));
  expect(skills.queryByText("Score / 100")).toBeNull();
  const skillMeter = skills.getByRole("meter", {
    name: "Share of combined skill scores",
  });
  expect(skillMeter.getAttribute("aria-valuemax")).toBe("262");
  expect(skillMeter.getAttribute("aria-valuenow")).toBe("262");
  expect(skillMeter.getAttribute("aria-valuetext")).toBe(
    "Reading 78%, Listening 69%, Writing 61%, Speaking 54%",
  );
  for (const score of [78, 69, 61, 54]) {
    expect(skills.getByText(`${score}%`)).toBeTruthy();
  }

  const tenses = within(screen.getByRole("region", { name: "Verb tenses" }));
  expect(tenses.queryByText("Mastery")).toBeNull();
  expect(tenses.getAllByRole("meter")).toHaveLength(6);

  const vocabulary = within(
    screen.getByRole("region", { name: "Recent vocabulary" }),
  );
  expect(
    vocabulary.getAllByRole("columnheader").map((column) => column.textContent),
  ).toEqual([
    "Word",
    "Meaning",
    "Part of speech",
    "Mastery",
    "Trend",
    "Practice",
  ]);
  const cells = within(vocabulary.getAllByRole("row")[1]).getAllByRole("cell");
  expect(cells.slice(0, 3).map((cell) => cell.textContent)).toEqual([
    "accorgersi",
    "to notice",
    "verb",
  ]);
});
