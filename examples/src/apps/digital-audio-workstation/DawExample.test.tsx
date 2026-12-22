// @vitest-environment jsdom
// cspell:ignore unstub Arpeggiator
import "../../../../src/react/test/setup";
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import DawExample from "./DawExample";

function slider(name: string) {
  return screen.getByRole<HTMLInputElement>("slider", { name });
}

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

const paneKey = "density-ui:example-pane-sizes:v1:digital-audio-workstation";

test("the drawer caps previously saved heights at 400px", () => {
  try {
    localStorage.setItem(paneKey, JSON.stringify({ effects: 520 }));
    render(<DawExample />);
    expect(screen.getByLabelText("Effects chain").style.flexBasis).toBe(
      "400px",
    );
  } finally {
    localStorage.removeItem(paneKey);
  }
});

test.each([
  [600, 400],
  [500, 308],
])(
  "with %i pixels available the effects rail limits drawer height to %i pixels",
  async (available, maximum) => {
    const user = userEvent.setup();
    try {
      const { unmount } = render(<DawExample />);
      const rail = screen.getByRole("separator", { name: "Resize effects" });
      const drawer = screen.getByLabelText("Effects chain");
      expect(drawer.style.flexBasis).toBe("168px");
      expect(rail.getAttribute("aria-orientation")).toBe("horizontal");
      expect(rail.getAttribute("aria-controls")).toBe(drawer.id);
      Object.defineProperty(rail.previousElementSibling, "offsetHeight", {
        value: available - 168,
      });
      Object.defineProperty(drawer, "offsetHeight", { value: 168 });
      rail.focus();
      await user.keyboard("{ArrowUp}");
      expect(drawer.style.flexBasis).toBe("184px");
      await user.keyboard("{Home}");
      expect(rail.getAttribute("aria-valuenow")).toBe("0");
      expect(drawer.style.flexBasis).toBe("128px");
      await user.keyboard("{End}");
      expect(rail.getAttribute("aria-valuenow")).toBe("100");
      expect(drawer.style.flexBasis).toBe(`${maximum}px`);
      unmount();
      render(<DawExample />);
      expect(screen.getByLabelText("Effects chain").style.flexBasis).toBe(
        `${maximum}px`,
      );
    } finally {
      localStorage.removeItem(paneKey);
    }
  },
);

test("effects share one horizontal scrolling area with fades on both edges", () => {
  render(<DawExample />);
  const drawer = screen.getByLabelText("Effects chain");
  expect(drawer.dataset.dnDepth).toBe("-2");
  const row = drawer.querySelector(".daw-devices");
  expect(row?.getAttribute("data-dn-padding")).toBe("lg");
  expect(row?.getAttribute("data-dn-gap")).toBe("2xl");
  const effects = within(drawer);
  const strip = effects
    .getByText("Equalizer")
    .closest(".dn-base-ui-scroll-area-horizontal");
  const devices = strip?.querySelectorAll(".daw-device");
  expect(devices).toHaveLength(6);
  expect(strip?.querySelectorAll(".daw-device-graph")).toHaveLength(4);
  for (const device of devices ?? []) {
    expect(device.getAttribute("data-dn-depth")).toBe("2");
    expect(device.getAttribute("data-dn-flex")).toBe("fixed");
    expect(device.hasAttribute("data-dn-border")).toBe(false);
    expect(device.querySelector(".dn-base-ui-heading-start")).toBeNull();
  }
  expect(strip?.querySelectorAll(".dn-base-ui-scroll-area-fade")).toHaveLength(
    2,
  );
});

test("plate reverb shows Silver room only in the preset menu above its six dials", () => {
  render(<DawExample />);
  const plate = screen
    .getByText("Plate reverb")
    .closest<HTMLElement>(".daw-device")!;
  expect(plate.querySelector('svg[preserveAspectRatio="none"]')).toBeNull();
  expect(plate.style.width).toBe("auto");
  expect(plate.classList.contains("daw-device-graph")).toBe(false);
  const preset = within(plate).getByRole("combobox", { name: "Preset" });
  expect(preset.dataset.dnAppearance).toBe("outline");
  const field = preset.closest('[data-dn-field-orientation="vertical"]')!;
  expect(field.contains(within(plate).getByText("Preset"))).toBe(true);
  expect(preset.contains(within(plate).getByText("Silver room"))).toBe(true);
  const grid = plate.querySelector<HTMLElement>('[data-dn-layout="grid"]')!;
  expect(field.compareDocumentPosition(grid)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(grid.dataset.dnFlex).toBe("fill");
  expect(grid.dataset.dnViewAlignContent).toBe("start");
  expect(grid.dataset.dnJustify).toBe("start");
  expect(grid.dataset.dnGap).toBe("3xl");
  expect(grid.style.getPropertyValue("--dn-view-grid-columns")).toBe(
    "max-content max-content max-content",
  );
  for (const label of ["Pre-delay", "Size", "Width", "Decay", "Damp", "Mix"]) {
    expect(within(grid).getByText(label)).toBeTruthy();
  }
});

test("short drawers keep the same dial size and vertical readings across effects", () => {
  render(<DawExample />);
  for (const label of ["Pre-delay", "Thresh", "Feedback"]) {
    const reading = screen.getByText(label).parentElement!;
    expect(reading.dataset.dnOrientation).toBe("vertical");
    expect(reading.previousElementSibling?.getAttribute("width")).toBe("28");
  }

  // jsdom does not evaluate container queries. The drawer can resize the grid,
  // but must leave the shared dial artwork and reading layout alone.
  const styles = readFileSync(
    "src/apps/digital-audio-workstation/daw.css",
    "utf8",
  );
  expect(styles).not.toMatch(/\.daw-dial-grid\s*>/);
});

test("the equalizer shows its graph without dials", () => {
  render(<DawExample />);
  const eq = screen.getByText("Equalizer").closest<HTMLElement>(".daw-device")!;
  expect(eq.querySelector("svg[preserveAspectRatio='none']")).toBeTruthy();
  expect(within(eq).queryByText(/^(Freq|Gain|Q)$/)).toBeNull();
});

test.each([
  ["Equalizer", 4],
  ["Compressor", 1],
] as const)(
  "%s overlays its curve with large display-only markers",
  (name, count) => {
    render(<DawExample />);
    const device = screen.getByText(name).closest<HTMLElement>(".daw-device")!;
    const chart = device.querySelector(".daw-effect-chart > svg")!;
    expect(chart.querySelector("circle")).toBeNull();
    const markers = chart.parentElement!.querySelectorAll<HTMLElement>(
      ":scope > .dn-base-ui-map-marker",
    );
    expect(markers).toHaveLength(count);
    for (const marker of markers) {
      expect(chart.compareDocumentPosition(marker)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
      expect(marker.dataset.dnSize).toBe("lg");
      expect(marker.getAttribute("aria-hidden")).toBe("true");
      expect(marker.style.left).toMatch(/%$/);
      expect(marker.style.top).toMatch(/%$/);
    }
  },
);

test("the looper frames its two-tone waveform with two static timeline markers", () => {
  render(<DawExample />);
  const looper = screen
    .getByText("Looper")
    .closest<HTMLElement>(".daw-device")!;
  expect(within(looper).queryByText("Two bars")).toBeNull();
  expect(within(looper).queryByRole("slider")).toBeNull();
  const playhead = slider("Playhead")
    .closest(".daw-lanes")!
    .querySelector(".daw-scrubber")!;
  const markers = looper.querySelectorAll(".daw-scrubber");
  expect(Array.from(markers, (marker) => marker.getAttribute("x"))).toEqual([
    "10%",
    "90%",
  ]);
  for (const marker of markers) {
    expect(marker.querySelector("path")!.getAttribute("d")).toBe(
      playhead.querySelector("path")!.getAttribute("d"),
    );
    expect(marker.querySelector("rect")!.getAttribute("height")).toBe("100%");
  }
  const waveform = looper.querySelector('svg[preserveAspectRatio="none"]')!;
  expect(
    Array.from(waveform.querySelectorAll("g > path"), (part) =>
      part.getAttribute("opacity"),
    ),
  ).toEqual(["0.25", "0.88", "0.88", "0.25"]);
});

test("the arpeggiator stacks Key above Pattern and keeps its dials in two columns", () => {
  render(<DawExample />);
  const device = screen
    .getByText("Arpeggiator")
    .closest<HTMLElement>(".daw-device")!;
  const arp = within(device);
  const [key, pattern] = ["Key", "Pattern"].map((label) => {
    const select = arp.getByRole("combobox", { name: label });
    expect(select.dataset.dnAppearance).toBe("outline");
    const field = select.closest('[data-dn-field-orientation="vertical"]')!;
    expect(field.contains(arp.getByText(label))).toBe(true);
    return field;
  });
  expect(key.parentElement).toBe(pattern.parentElement);
  expect(key.compareDocumentPosition(pattern)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(key.parentElement?.dataset.dnLayout).toBe("flex");
  expect(key.parentElement?.dataset.dnOrientation).toBe("vertical");
  expect(key.parentElement?.style.width).toBe("100%");
  const grid = device.querySelector<HTMLElement>(".daw-arpeggiator-dials")!;
  expect(grid.dataset.dnLayout).toBe("grid");
  expect(grid.dataset.dnViewAlignContent).toBe("start");
  expect(grid.dataset.dnJustify).toBe("start");
  expect(grid.dataset.dnGap).toBe("3xl");
  expect(grid.style.gridTemplateColumns).toBe("repeat(2, minmax(0, 1fr))");
  for (const label of ["Rate", "Gate", "Swing"]) {
    expect(within(grid).getByText(label)).toBeTruthy();
  }
  expect(arp.queryByRole("slider")).toBeNull();
});

test("choosing a pattern and key changes the arpeggiator notes", async () => {
  const user = userEvent.setup();
  render(<DawExample />);
  const device = screen
    .getByText("Arpeggiator")
    .closest<HTMLElement>(".daw-device")!;
  const arp = within(device);
  const notes = (name: string) =>
    Array.from(
      arp
        .getByRole("img", { name: "Arpeggiator notes in " + name })
        .querySelectorAll("rect"),
      (note) => Number(note.getAttribute("y")),
    );
  const initial = notes("C, Up and down");
  expect(initial.length).toBeGreaterThan(1);
  expect(arp.getAllByText("Up and down")).toHaveLength(1);
  await user.click(arp.getByRole("combobox", { name: "Pattern" }));
  await user.click(await screen.findByRole("option", { name: "Down" }));
  const descending = notes("C, Down");
  expect(descending[0]).toBeLessThan(initial[0]);
  await user.click(arp.getByRole("combobox", { name: "Key" }));
  await user.click(await screen.findByRole("option", { name: "D" }));
  const transposed = notes("D, Down");
  expect(transposed[0]).toBeLessThan(descending[0]);
});

test("changing tracks shows their effects and retains the mix", async () => {
  const user = userEvent.setup();
  render(<DawExample />);
  click("Select Bass");
  const effects = () => within(screen.getByLabelText("Effects chain"));
  expect(effects().getByText("Sub lift")).toBeTruthy();
  expect(effects().queryByRole("slider")).toBeNull();
  for (const name of [
    "Equalizer",
    "Compressor",
    "Tape delay",
    "Plate reverb",
    "Looper",
    "Arpeggiator",
  ]) {
    expect(effects().getByText(name)).toBeTruthy();
    const options = effects().getByRole<HTMLButtonElement>("button", {
      name: name + " options",
    });
    expect(options.disabled).toBe(false);
    expect(options.getAttribute("aria-disabled")).not.toBe("true");
    await user.click(options);
    expect(screen.queryByRole("menu")).toBeNull();
    expect(effects().getByText("Sub lift")).toBeTruthy();
  }
  const mixer = within(screen.getByLabelText("Mixer"));
  const volume = mixer.getByRole<HTMLInputElement>("slider", {
    name: "Bass volume",
  });
  const pan = mixer.getByRole<HTMLInputElement>("slider", { name: "Bass pan" });
  const originalVolume = volume.valueAsNumber;
  const originalPan = pan.valueAsNumber;
  volume.focus();
  await user.keyboard("{ArrowLeft}");
  fireEvent.change(pan, { target: { value: String(originalPan + 1) } });
  click("Select Drums");
  expect(effects().getByText("Equalizer")).toBeTruthy();
  expect(effects().getByText("Punch")).toBeTruthy();
  expect(effects().queryByText("Sub lift")).toBeNull();
  expect(slider("Bass volume").valueAsNumber).toBeLessThan(originalVolume);
  expect(slider("Bass pan").valueAsNumber).toBeGreaterThan(originalPan);
});

test("the mixer header places subdued timeline zoom before the options button", () => {
  render(<DawExample />);
  const mixer = within(screen.getByLabelText("Mixer"));
  const options = mixer.getByRole("button", { name: "Mixer options" });
  const zoom = mixer.getByLabelText("Timeline zoom controls");
  expect(options.closest(".daw-side-header")?.contains(zoom)).toBe(true);
  expect(zoom.compareDocumentPosition(options)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(mixer.queryByText("Mixer")).toBeNull();
  expect(
    zoom.closest("[data-dn-emphasis]")?.getAttribute("data-dn-emphasis"),
  ).toBe("tertiary");
  for (const button of within(zoom).getAllByRole("button")) {
    expect(button.dataset.dnEmphasis).toBe("tertiary");
  }
  expect(options.dataset.dnAppearance).toBe("ghost");
  expect(options.dataset.dnEmphasis).toBe("tertiary");
});

test("mixer channels show left and right markers and a subdued volume slider", () => {
  render(<DawExample />);
  const mixer = within(screen.getByLabelText("Mixer"));
  expect(mixer.queryByText(/^(Pan|Vol|C|[LR]\d+|\d+%)$/)).toBeNull();
  const pan = slider("Drums pan").closest<HTMLElement>(".daw-pan")!;
  expect(within(pan).getByText("L")).toBeTruthy();
  expect(within(pan).getByText("R")).toBeTruthy();
  const volume = slider("Drums volume").closest(".dn-base-ui-slider");
  expect(volume?.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(
    volume
      ?.querySelector(".dn-base-ui-slider-track")
      ?.getAttribute("data-dn-radius"),
  ).toBe("xs");
});

function meterLevels(name: string) {
  return Array.from(
    screen.getByLabelText(name + " levels").querySelectorAll('[role="meter"]'),
    (bar) => Number(bar.getAttribute("aria-valuenow")),
  );
}

function expectMetersIdle() {
  const meters = screen.getAllByLabelText(/ levels$/);
  expect(meters).toContain(screen.getByLabelText("Compressor levels"));
  for (const meter of meters) {
    expect(meter.getAttribute("role")).toBe("img");
    expect(meter.querySelectorAll("[data-dn-meter-track]")).toHaveLength(2);
    expect(
      Array.from(
        meter.querySelectorAll('[role="meter"][aria-hidden="true"]'),
        (bar) => bar.getAttribute("aria-valuenow"),
      ),
    ).toEqual(["0", "0"]);
  }
}

function expectMetersActive() {
  expect(meterLevels("Compressor")).toEqual(meterLevels("Drums"));
  expect(Math.min(...meterLevels("Drums"))).toBeGreaterThan(0);
}

test("the stereo meter beside the compressor curve follows the selected channel", () => {
  render(<DawExample />);
  const device = screen
    .getByText("Compressor")
    .closest<HTMLElement>(".daw-device")!;
  const meter = within(device).getByRole("img", { name: "Compressor levels" });
  expect(meter.previousElementSibling?.querySelector("svg")).toBeTruthy();
  click("Play");
  expectMetersActive();
  click("Mute Drums");
  expect(meterLevels("Compressor")).toEqual([0, 0]);
  click("Select Bass");
  expect(Math.min(...meterLevels("Bass"))).toBeGreaterThan(0);
  expect(meterLevels("Compressor")).toEqual(meterLevels("Bass"));
  click("Solo Guitar");
  expect(meterLevels("Compressor")).toEqual([0, 0]);
});

test("meter wells stay visible at zero before playback, while paused and after stopping", () => {
  render(<DawExample />);
  expectMetersIdle();
  click("Play");
  expectMetersActive();
  click("Pause");
  expectMetersIdle();
  fireEvent.change(slider("Playhead"), { target: { value: "64" } });
  expectMetersIdle();
  click("Play");
  expectMetersActive();
  click("Stop");
  expectMetersIdle();
});

test("scrubbing during playback keeps the meters at zero until release", () => {
  render(<DawExample />);
  click("Play");
  const playhead = slider("Playhead");
  fireEvent.keyDown(playhead, { key: "ArrowRight" });
  expectMetersIdle();
  fireEvent.keyUp(playhead, { key: "ArrowRight" });
  expectMetersActive();
  vi.spyOn(playhead, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 800, 400),
  );
  fireEvent.pointerDown(playhead, { button: 0, clientX: 400, clientY: 20 });
  expectMetersIdle();
  fireEvent.pointerUp(playhead);
  expectMetersActive();
});

test("dragging the pan dial moves the stereo balance without changing volume", () => {
  render(<DawExample />);
  click("Play");
  const pan = slider("Drums pan");
  const volume = slider("Drums volume").value;
  expect(pan.valueAsNumber).toBe(0);
  expect(pan.getAttribute("aria-valuetext")).toBe("Center");
  fireEvent.pointerDown(pan, { button: 0, clientX: 100, clientY: 100 });
  fireEvent.pointerMove(pan, { clientX: 100, clientY: 20 });
  expect(pan.valueAsNumber).toBe(50);
  expect(pan.getAttribute("aria-valuetext")).toBe("50 right");
  expect(meterLevels("Drums")[0]).toBe(0);
  expect(meterLevels("Drums")[1]).toBeGreaterThan(0);
  fireEvent.pointerMove(pan, { clientX: 20, clientY: 100 });
  fireEvent.pointerUp(pan);
  expect(pan.valueAsNumber).toBe(-50);
  expect(pan.getAttribute("aria-valuetext")).toBe("50 left");
  expect(meterLevels("Drums")[0]).toBeGreaterThan(0);
  expect(meterLevels("Drums")[1]).toBe(0);
  expect(slider("Drums volume").value).toBe(volume);
});

test("renaming a selected track keeps its mix, effects and selection", async () => {
  const user = userEvent.setup();
  render(<DawExample />);
  const select = screen.getByRole("button", { name: "Select Bass" });
  expect(select.hasAttribute("data-dn-button-square")).toBe(true);
  expect(select.textContent).toBe("");
  expect(select.querySelector("svg")).toBeTruthy();
  fireEvent.click(select);
  click("Solo Bass");
  const volume = slider("Bass volume").value;
  const name = screen.getByRole("textbox", { name: "Rename Bass" });
  expect(name.dataset.dnAppearance).toBe("ghost");
  expect(name.dataset.dnEmphasis).toBe("primary");
  await user.clear(name);
  await user.type(name, "Low end{Enter}");
  expect(
    screen.getByLabelText("Select Low end").getAttribute("aria-pressed"),
  ).toBe("true");
  expect(
    screen.getByLabelText("Solo Low end").getAttribute("aria-pressed"),
  ).toBe("true");
  expect(slider("Low end volume").value).toBe(volume);
  expect(slider("Low end pan")).toBeTruthy();
  expect(screen.getByText("Sub lift")).toBeTruthy();
  click("Select Drums");
  click("Select Low end");
  expect(screen.getByText("Sub lift")).toBeTruthy();
});

test("editing a different track commits on blur and discards canceled or blank names", async () => {
  const user = userEvent.setup();
  render(<DawExample />);
  const name = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Rename Bass",
  });
  await user.clear(name);
  await user.type(name, "Sub");
  await user.tab();
  expect(screen.getByLabelText("Rename Sub")).toBe(name);
  expect(
    screen.getByLabelText("Select Drums").getAttribute("aria-pressed"),
  ).toBe("true");
  await user.clear(name);
  await user.type(name, "New{Escape}");
  expect(name.value).toBe("Sub");
  await user.clear(name);
  await user.type(name, "   ");
  await user.tab();
  expect(name.value).toBe("Sub");
});

test("song position seeks by bar, beat and subdivision on Enter or blur", async () => {
  const user = userEvent.setup();
  render(<DawExample />);
  const position = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Song position",
  });
  const playhead = slider("Playhead");
  expect(position.value).toBe("11 . 01 . 01");
  await user.clear(position);
  await user.keyboard("02 . 03 . 02{Enter}");
  expect(playhead.valueAsNumber).toBe(6.25);
  await user.clear(position);
  await user.keyboard("33.1.1");
  await user.tab();
  expect(playhead.value).toBe(playhead.max);
  expect(position.value).toBe("33 . 01 . 01");
  click("Go to start");
  expect(position.value).toBe("01 . 01 . 01");
});

test("canceled and invalid song positions revert without seeking", async () => {
  const user = userEvent.setup();
  render(<DawExample />);
  const position = screen.getByRole<HTMLInputElement>("textbox", {
    name: "Song position",
  });
  const playhead = slider("Playhead");
  const original = position.value;
  const start = playhead.value;
  for (const edit of [
    "2.1.1{Escape}",
    "bad{Enter}",
    "1.5.1{Enter}",
    "1.1.0{Enter}",
    "33.1.2{Enter}",
  ]) {
    await user.clear(position);
    await user.keyboard(edit);
    expect(position.value).toBe(original);
    expect(playhead.value).toBe(start);
  }
});

test("tempo remains editable without a visible BPM label", () => {
  render(<DawExample />);
  expect(screen.queryByText("BPM")).toBeNull();
  const tempo = screen.getByLabelText<HTMLInputElement>("Tempo");
  fireEvent.change(tempo, { target: { value: "110" } });
  fireEvent.blur(tempo);
  expect(tempo.value).toBe("110");
});

test("window controls replace the project title and the track list has no heading", () => {
  render(<DawExample />);
  const controls = screen.getByLabelText("Window controls");
  expect(controls.dataset.dnMacTrafficLightsVariant).toBe("gray");
  const header = controls.closest(".dn-base-ui-window-header");
  expect(header?.contains(screen.getByLabelText("Transport controls"))).toBe(
    true,
  );
  expect(header?.contains(screen.getByLabelText("Tempo"))).toBe(true);
  expect(screen.queryByText("After hours")).toBeNull();
  expect(
    within(screen.getByLabelText("Track list")).queryByText("Tracks"),
  ).toBeNull();
});

test("the toolbar places timing before playback and leaves zoom to the mixer", () => {
  render(<DawExample />);
  const playback = screen.getByLabelText("Transport controls");
  const timing = [
    screen.getByRole("textbox", { name: "Song position" }),
    screen.getByText("4/4"),
    screen.getByLabelText("Tempo"),
  ];
  for (const item of timing) {
    expect(item.compareDocumentPosition(playback)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  }
  const header = playback.closest<HTMLElement>(".dn-base-ui-window-header")!;
  expect(within(header).queryByLabelText("Timeline zoom controls")).toBeNull();
  expect(within(header).queryByText(/^\d+%$/)).toBeNull();
});

test("mute, solo and record arm toggle independently for each track", () => {
  render(<DawExample />);
  const tracks = within(screen.getByLabelText("Track list"));
  for (const [action, activeColor] of [
    ["Mute", "yellow"],
    ["Solo", "blue"],
    ["Arm", "red"],
  ] as const) {
    const button = tracks.getByLabelText(action + " Drums");
    function expectState(active: boolean) {
      expect(button.getAttribute("aria-pressed")).toBe(String(active));
      expect(button.hasAttribute("data-selected")).toBe(active);
      expect(button.dataset.dnEmphasis).toBe(active ? "secondary" : "tertiary");
      expect(button.dataset.dnAppearance).toBe("filled");
      expect(button.dataset.dnColor).toBe(active ? activeColor : undefined);
      expect(button.querySelector("svg")?.getAttribute("fill")).toBe(
        action === "Arm" ? "currentColor" : "none",
      );
      expect(button.querySelector("svg")?.getAttribute("stroke")).toBe(
        "currentColor",
      );
    }
    expectState(false);
    expect(button.textContent).toBe("");
    fireEvent.click(button);
    expectState(true);
    expect(
      screen.getByLabelText(action + " Bass").getAttribute("aria-pressed"),
    ).toBe("false");
    fireEvent.click(button);
    expectState(false);
  }
});

test("the stereo meter responds to muting a track and soloing another", () => {
  render(<DawExample />);
  click("Play");
  const original = meterLevels("Drums");
  expect(original).toEqual([expect.any(Number), expect.any(Number)]);
  expect(Math.min(...original)).toBeGreaterThan(0);
  click("Mute Drums");
  expect(meterLevels("Drums")).toEqual([0, 0]);
  click("Mute Drums");
  expect(meterLevels("Drums")).toEqual(original);
  click("Solo Bass");
  expect(meterLevels("Drums")).toEqual([0, 0]);
});

test("track controls, clips and mixer share vertical scrolling while the ruler follows the viewport", () => {
  render(<DawExample />);
  const viewport = screen
    .getByLabelText("Track list")
    .closest<HTMLElement>(".dn-base-ui-scroll-area-viewport")!;
  const scroller = viewport.closest(".dn-base-ui-scroll-area-both");
  expect(
    scroller?.querySelector(":scope > .dn-base-ui-scroll-area-fade"),
  ).toBeNull();
  const lanes = slider("Playhead").closest<HTMLElement>(".daw-lanes")!;
  const grid = lanes.closest<HTMLElement>(".daw-grid")!;
  expect(viewport.contains(lanes)).toBe(true);
  expect(viewport.contains(screen.getByLabelText("Mixer"))).toBe(true);
  fireEvent.scroll(viewport, { target: { scrollTop: 72 } });
  expect(grid.style.getPropertyValue("--daw-scroll")).toBe("72px");
  const timeline = lanes.closest(".dn-base-ui-scroll-area-viewport")!;
  expect(timeline).not.toBe(viewport);
  fireEvent.scroll(timeline, { target: { scrollLeft: 120 } });
  expect(grid.style.getPropertyValue("--daw-scroll")).toBe("72px");
});

test("the beat ruler spans all 32 bars and adds labels at 175% zoom", () => {
  render(<DawExample />);
  const ruler = screen.getByRole("group", { name: "Song bars" });
  expect(ruler.querySelectorAll("line")).toHaveLength(129);
  expect(ruler.querySelector('[data-value="64"]')?.getAttribute("x1")).toBe(
    "240",
  );
  expect(within(ruler).getByText("1")).toBeTruthy();
  expect(within(ruler).queryByText("2")).toBeNull();
  fireEvent.change(slider("Timeline zoom"), { target: { value: "175" } });
  expect(within(ruler).getByText("2")).toBeTruthy();
  expect(within(ruler).getByText("32")).toBeTruthy();
  expect(within(ruler).queryByText("33")).toBeNull();
});

test("zoom keeps the scrubbed position and transport jumps to either end", () => {
  render(<DawExample />);
  const playhead = slider("Playhead");
  const viewport = playhead.closest<HTMLElement>(
    ".dn-base-ui-scroll-area-viewport",
  )!;
  const scroller = viewport.closest(".dn-base-ui-scroll-area-horizontal");
  expect(scroller?.querySelector(".dn-base-ui-scroll-area-fade")).toBeNull();
  Object.defineProperty(viewport, "clientWidth", { value: 800 });
  fireEvent.change(playhead, { target: { value: "64" } });
  // The midpoint moves from 400 to 500 pixels as the timeline zooms to 125%.
  Object.defineProperty(viewport, "scrollWidth", { value: 1000 });
  click("Zoom in");
  expect(viewport.scrollLeft).toBeCloseTo(100);
  expect(slider("Timeline zoom").value).toBe("125");
  expect(slider("Playhead").value).toBe("64");
  click("Go to end");
  expect(slider("Playhead").value).toBe(slider("Playhead").max);
  click("Go to start");
  expect(slider("Playhead").value).toBe("0");
});

test("the filled playback buttons stay grouped separately from the loop toggle", () => {
  render(<DawExample />);
  const transport = within(
    screen.getByRole("group", { name: "Transport controls" }),
  );
  const playback = transport.getByRole("group", { name: "Playback" });
  const buttons = within(playback).getAllByRole("button");
  expect(buttons.map((button) => button.getAttribute("aria-label"))).toEqual([
    "Go to start",
    "Stop",
    "Play",
    "Go to end",
  ]);
  const loop = transport.getByRole("button", { name: "Loop", pressed: false });
  expect(playback.contains(loop)).toBe(false);
  for (const button of [...buttons, loop]) {
    expect(button.dataset.dnAppearance).toBe("filled");
  }
  fireEvent.click(loop);
  expect(loop.getAttribute("aria-pressed")).toBe("true");
  click("Play");
  expect(
    within(playback).getByRole("button", { name: "Pause" }).dataset
      .dnAppearance,
  ).toBe("filled");
  click("Pause");
  expect(loop.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(loop);
  expect(loop.getAttribute("aria-pressed")).toBe("false");
});

test("play advances the arrangement and pause holds its position", () => {
  vi.useFakeTimers({
    toFake: [
      "setTimeout",
      "clearTimeout",
      "setInterval",
      "clearInterval",
      "performance",
    ],
  });
  // Supply timestamps missing from the shared animation mock.
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
    window.setTimeout(() => callback(performance.now()), 16),
  );
  try {
    render(<DawExample />);
    const position = () => slider("Playhead").valueAsNumber;
    const start = position();
    click("Play");
    act(() => vi.advanceTimersByTime(1000));
    click("Pause");
    const paused = position();
    expect(paused).toBeGreaterThan(start);
    act(() => vi.advanceTimersByTime(1000));
    expect(position()).toBe(paused);
    click("Stop");
    expect(position()).toBe(0);
  } finally {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});
