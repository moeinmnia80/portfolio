import type { Block, DocPage } from "./types";
import { uiApi, type UiPart } from "./ui-api.generated";

/**
 * One docs page per component, in the order of the sidebar. The page is assembled from three sources:
 *   - this file: the lead, anatomy, which live examples to show, keyboard table
 *   - ui-api.generated.ts: props, defaults, JSDoc, size budget, a11y notes (from the real source and meta.json)
 *   - ui-examples.generated.ts: the code of each live example (from components/ui-demo/examples)
 * Structure follows the docs people already know: preview, installation, usage, examples, API reference, accessibility.
 */

type Example = { id: string; title: string; text: string };
type Spec = {
  slug: string;
  title: string;
  group: "Actions" | "Forms" | "Overlays" | "Layout" | "Navigation" | "Feedback";
  lead: string;
  anatomy: string;
  /** the first one is the preview at the top of the page, the others go under Examples */
  examples: Example[];
  keys?: [string, string][];
  pattern?: string;
  notes?: string[];
  /** description per part; JSDoc from the source wins when it exists */
  parts?: Record<string, string>;
  /** description per prop: "Part.prop" or just "prop" */
  props?: Record<string, string>;
  /** hand-written props for parts whose props are a union type the generator cannot flatten */
  extraProps?: Record<string, [string, string, string, string][]>;
};

const COMMON: Record<string, string> = {
  open: "Controlled open state.",
  defaultOpen: "Initial open state when you do not control it.",
  onOpenChange: "Called when the open state should change.",
  value: "Controlled value.",
  defaultValue: "Initial value when you do not control it.",
  onValueChange: "Called with the new value.",
  checked: "Controlled checked state.",
  defaultChecked: "Initial checked state when you do not control it.",
  onCheckedChange: "Called with the new checked state.",
  disabled: "Disables the part and removes it from the tab order where that is appropriate.",
  required: "Marks the control as required (`aria-required`, and native validation inside a form).",
  asChild: "Render the child element instead of the default one, merging props, event handlers and ref into it.",
  orientation: "Layout and arrow-key axis.",
  side: "Preferred side of the trigger. Flips automatically when there is no room.",
  align: "Alignment against the trigger.",
  offset: "Distance from the trigger, in px.",
  size: "Control height (uses the `--ui-h-*` tokens).",
  variant: "Visual style.",
  name: "Form field name, so the value is submitted with the form.",
  placeholder: "Text shown while nothing is chosen.",
  children: "Content of the part.",
  label: "Accessible name or visible text. A prop, so you can translate it.",
  id: "Id of the element.",
  min: "Smallest allowed value.",
  max: "Largest allowed value.",
  step: "Amount of one step.",
  pressed: "Controlled pressed state.",
  defaultPressed: "Initial pressed state when you do not control it.",
  onPressedChange: "Called with the new pressed state.",
  invalid: "Marks the control as invalid: sets `aria-invalid` and shows the error.",
  icon: "The icon to show. Decorative; the `label` is what gets announced.",
  hideSteppers: "Hide the increase and decrease buttons.",
  incrementLabel: "Accessible name of the increase button.",
  decrementLabel: "Accessible name of the decrease button.",
  isActive: "Marks the link as the current page (`aria-current=\"page\"`).",
  pageCount: "Total number of pages.",
  onPageChange: "Called with the page number the user chose.",
  siblingCount: "Pages shown on each side of the current one.",
  boundaryCount: "Pages always shown at the start and at the end.",
  title: "The name of the step.",
  description: "A short line under the title.",
};

const ELEMENT: Record<string, string> = { heading: "heading (h1 to h6)", element: "HTML element" };

const lead = (s: string) => s;

const specs: Spec[] = [
  /* ------------------------------------------------------------------ Actions */
  {
    slug: "button",
    title: "Button",
    group: "Actions",
    lead: "A native `<button>` with variants, sizes, a CSS-only loading state and `asChild` for links.",
    anatomy: `import { Button } from "@/components/ui/button";

<Button variant="outline" size="md">Save</Button>`,
    examples: [
      { id: "ButtonVariants", title: "Variants", text: "Six looks. They are tokens, so every skin restyles them without code changes." },
      { id: "ButtonSizes", title: "Sizes", text: "Heights come from `--ui-h-sm`, `--ui-h-md` and `--ui-h-lg`. The `icon` sizes make a square button." },
      { id: "ButtonLoading", title: "Loading", text: "`loading` shows a spinner and blocks clicks, but the button stays focusable and keeps its width, unlike `disabled`. It sets `aria-busy`." },
      { id: "ButtonAsLink", title: "As a link", text: "`asChild` renders your element (an `<a>`, a router `Link`) with the button's styles and behavior." },
    ],
    keys: [["Enter / Space", "Activates the button."]],
    pattern: "Uses the native `<button>`, so there is no ARIA to get wrong. `type` is `button` unless you set it, so it never submits a form by accident.",
    parts: { Button: "The button. Accepts every `<button>` attribute." },
    props: { "Button.size": "`sm`, `md`, `lg`, or `icon`, `icon-sm`, `icon-lg` for a square icon-only button.", "Button.loading": "Shows a spinner and ignores clicks. Stays focusable; sets `aria-busy` and `aria-disabled`." },
  },
  {
    slug: "icon-button",
    title: "Icon Button",
    group: "Actions",
    lead: "A square button with only an icon. The accessible name is a required prop, so it cannot be forgotten.",
    anatomy: `import { IconButton } from "@/components/ui/icon-button";

<IconButton label="Add item" icon={<PlusIcon />} />`,
    examples: [{ id: "IconButtonDemo", title: "Icon button", text: "`label` becomes both `aria-label` and the native `title` tooltip. It accepts the same `variant` values as Button." }],
    keys: [["Enter / Space", "Activates the button."]],
    pattern: "Native `<button>`. `label` is required in the types, which is how icon-only controls usually lose their name.",
    parts: { IconButton: "A Button with an icon child. Extra props go to the underlying Button." },
  },
  {
    slug: "button-group",
    title: "Button Group",
    group: "Actions",
    lead: "Joins buttons into one segmented control. Corner radii follow the reading direction.",
    anatomy: `import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";

<ButtonGroup aria-label="Text alignment">
  <Button variant="outline">Left</Button>
  <Button variant="outline">Right</Button>
</ButtonGroup>`,
    examples: [
      { id: "ButtonGroupDemo", title: "Horizontal", text: "Neighbouring borders collapse into one line and only the outer corners stay rounded, also in RTL." },
      { id: "ButtonGroupVertical", title: "Vertical", text: "`orientation=\"vertical\"` stacks the buttons." },
    ],
    pattern: "A plain `role=\"group\"` container. Give it an `aria-label` so screen readers can announce what the group is.",
    parts: { ButtonGroup: "The group wrapper (`role=\"group\"`). Accepts every `<div>` attribute." },
  },
  {
    slug: "toggle",
    title: "Toggle",
    group: "Actions",
    lead: "A two-state button. It reports its state with `aria-pressed`.",
    anatomy: `import { Toggle } from "@/components/ui/toggle";

<Toggle aria-label="Bold" defaultPressed>Bold</Toggle>`,
    examples: [
      { id: "ToggleDemo", title: "Toggle", text: "Use `variant=\"outline\"` for a bordered look." },
      { id: "ToggleControlled", title: "Controlled", text: "Pass `pressed` and `onPressedChange` to own the state." },
    ],
    keys: [["Enter / Space", "Toggles the pressed state."]],
    pattern: "Native `<button>` with `aria-pressed`, as in the WAI-ARIA toggle button pattern.",
    parts: { Toggle: "The toggle button. Accepts every `<button>` attribute." },
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    group: "Actions",
    lead: "A set of toggles with single or multiple selection and one tab stop (roving focus).",
    anatomy: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

<ToggleGroup type="single" value={view} onValueChange={setView} aria-label="Layout">
  <ToggleGroupItem value="list">List</ToggleGroupItem>
  <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
</ToggleGroup>`,
    examples: [
      { id: "ToggleGroupSingle", title: "Single", text: "One item is pressed at a time. Pressing it again clears the value (`\"\"`)." },
      { id: "ToggleGroupMultiple", title: "Multiple", text: "`type=\"multiple\"` takes and returns an array of values." },
    ],
    keys: [
      ["Tab", "Moves focus into the group (to the pressed item, or the first) and out again."],
      ["Arrow keys", "Move focus between items. They follow the reading direction in RTL."],
      ["Home / End", "Focus the first or last item."],
      ["Enter / Space", "Toggle the focused item."],
    ],
    pattern: "A `role=\"group\"` of `aria-pressed` buttons with a roving tabindex.",
    parts: { ToggleGroup: "The group. `type` is `single` or `multiple`.", ToggleGroupItem: "One toggle. Accepts the Toggle props except the pressed state, which the group owns." },
    extraProps: {
      ToggleGroup: [
        ["type", '"single" | "multiple"', "", "Required. Decides whether `value` is a string or an array."],
        ["value / defaultValue", "string | string[]", "", "Controlled or initial value: a string for `single` (`\"\"` means none), an array for `multiple`."],
        ["onValueChange", "(value) => void", "", "Called with the new value."],
        ["variant", '"default" | "outline"', '"default"', "Visual style of every item."],
        ["size", '"sm" | "md" | "lg"', '"md"', "Size of every item."],
        ["orientation", '"horizontal" | "vertical"', "", "Arrow-key axis and layout."],
        ["loop", "boolean", "true", "Wrap focus from the last item to the first."],
        ["dir", '"ltr" | "rtl"', "detected", "Override the detected text direction."],
        ["disabled", "boolean", "false", "Disables every item."],
      ],
    },
  },
  {
    slug: "link",
    title: "Link",
    group: "Actions",
    lead: "A styled anchor with safe external links and `asChild` for router components.",
    anatomy: `import { Link } from "@/components/ui/link";

<Link href="/docs">Docs</Link>
<Link href="https://example.com" external>Example</Link>`,
    examples: [{ id: "LinkDemo", title: "Link", text: "`external` adds `target=\"_blank\"`, `rel=\"noopener noreferrer\"` and a visually hidden \"opens in a new tab\" notice, so the change of context is announced." }],
    keys: [["Enter", "Follows the link."]],
    pattern: "Native `<a>`. External links announce that they open a new tab (the text is a prop, so you can translate it).",
    parts: { Link: "The anchor. Accepts every `<a>` attribute. Use `asChild` with Next.js or React Router links." },
  },

  /* ------------------------------------------------------------------ Forms */
  {
    slug: "field",
    title: "Field",
    group: "Forms",
    lead: "Wires a label, a control, a description and an error together, so nobody has to remember `htmlFor` and `aria-describedby`.",
    anatomy: `import { Field, FieldLabel, FieldDescription, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

<Field invalid={!!error} required>
  <FieldLabel>Email</FieldLabel>
  <Input type="email" />
  <FieldDescription>We only use it for the receipt.</FieldDescription>
  {error && <FieldError>{error}</FieldError>}
</Field>`,
    examples: [
      { id: "FieldDemo", title: "With validation", text: "`invalid` sets `aria-invalid` on the control and shows the error. The description and the error are both referenced by `aria-describedby`." },
      { id: "FieldHorizontal", title: "Horizontal", text: "For a switch or checkbox next to its label." },
    ],
    pattern: "Label `for` and control `id` are generated and matched for you. The control gets `aria-describedby`, `aria-invalid`, `aria-required` and `disabled` from the field. It works with Input, Textarea, Select, Checkbox, Switch and the rest.",
    parts: {
      Field: "The wrapper that owns the ids and the state.",
      FieldLabel: "The label, linked to the control.",
      FieldContent: "Groups the control with its description and error when the field is horizontal.",
      FieldDescription: "Help text, referenced by the control.",
      FieldError: "The error message, shown while `invalid`. Announced to assistive technology.",
    },
  },
  {
    slug: "label",
    title: "Label",
    group: "Forms",
    lead: "A styled `<label>`. Use it on its own, or let Field wire it up for you.",
    anatomy: `import { Label } from "@/components/ui/label";

<Label htmlFor="name">Full name</Label>
<Input id="name" />`,
    examples: [{ id: "LabelDemo", title: "Label", text: "Clicking the label focuses its control." }],
    pattern: "A native `<label>`. Always connect it to a control with `htmlFor`, or wrap the control.",
    parts: { Label: "The label. Accepts every `<label>` attribute." },
  },
  {
    slug: "input",
    title: "Input",
    group: "Forms",
    lead: "A native `<input>` in three sizes. Works with react-hook-form's `register` as it is.",
    anatomy: `import { Input } from "@/components/ui/input";

<Input type="email" placeholder="you@example.com" aria-label="Email" />`,
    examples: [{ id: "InputSizes", title: "Sizes and states", text: "Sizes use the control-height tokens. `disabled` and `aria-invalid` are styled for you." }],
    pattern: "A native input, so autofill, validation and mobile keyboards work. Give every input a visible label or an `aria-label`.",
    parts: { Input: "The input. Accepts every `<input>` attribute except `size`, which is the visual size here." },
  },
  {
    slug: "textarea",
    title: "Textarea",
    group: "Forms",
    lead: "A native `<textarea>` that can grow with its content, in CSS only.",
    anatomy: `import { Textarea } from "@/components/ui/textarea";

<Textarea autoResize placeholder="Tell us more" aria-label="Message" />`,
    examples: [{ id: "TextareaDemo", title: "Fixed and auto-resizing", text: "`autoResize` uses `field-sizing: content`, so there is no script measuring the text." }],
    pattern: "A native textarea. Add a label or `aria-label`.",
    parts: { Textarea: "The textarea. Accepts every `<textarea>` attribute." },
  },
  {
    slug: "input-group",
    title: "Input Group",
    group: "Forms",
    lead: "One border and one focus ring around an input and its addons: text, icons, buttons.",
    anatomy: `import { InputGroup, InputGroupAddon, InputGroupButton } from "@/components/ui/input-group";
import { Input } from "@/components/ui/input";

<InputGroup>
  <InputGroupAddon>https://</InputGroupAddon>
  <Input aria-label="Domain" />
</InputGroup>`,
    examples: [{ id: "InputGroupDemo", title: "Prefix and clear button", text: "Order in the DOM is the order on screen, and it mirrors in RTL. Clicking an addon's empty space focuses the input." }],
    pattern: "The group is presentational. The input inside keeps its own label and semantics; give buttons an `aria-label`.",
    parts: {},
  },
  {
    slug: "password-input",
    title: "Password Input",
    group: "Forms",
    lead: "An input with a show / hide button. The button reports its state with `aria-pressed`.",
    anatomy: `import { PasswordInput } from "@/components/ui/password-input";

<PasswordInput aria-label="Password" />`,
    examples: [{ id: "PasswordInputDemo", title: "Password input", text: "`toggleLabel` is the accessible name of the reveal button, so you can translate it." }],
    keys: [["Enter / Space on the reveal button", "Shows or hides the password."]],
    pattern: "The input switches between `type=\"password\"` and `type=\"text\"`. The reveal button is a real button with `aria-pressed`.",
    parts: { PasswordInput: "Accepts the Input props except `type` and `size`." },
  },
  {
    slug: "number-input",
    title: "Number Input",
    group: "Forms",
    lead: "A spinbutton that understands Persian and Arabic digits and clamps the value when you leave the field.",
    anatomy: `import { NumberInput } from "@/components/ui/number-input";

<NumberInput value={qty} onValueChange={setQty} min={1} max={10} aria-label="Quantity" />`,
    examples: [{ id: "NumberInputDemo", title: "With limits", text: "Type or press the arrows. Typing `۴` gives 4. The value is clamped on commit, so typing is never fought mid-way." }],
    keys: [
      ["Arrow Up / Arrow Down", "Increase or decrease by `step`."],
      ["Page Up / Page Down", "Change by ten steps."],
      ["Home / End", "Jump to `min` or `max` when they are set."],
    ],
    pattern: "A `role=\"spinbutton\"` text input with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`. The steppers are real buttons with translatable labels.",
    parts: { NumberInput: "Accepts the Input props except `value`, `onChange`, `type` and `size`.", parseNumber: "A helper that turns text (with Persian or Arabic digits) into a number or `null`." },
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    group: "Forms",
    lead: "A native checkbox drawn with CSS. Forms, keyboard, RTL and forced colors work without extra code.",
    anatomy: `import { Checkbox } from "@/components/ui/checkbox";

<label>
  <Checkbox name="terms" checked={accepted} onCheckedChange={setAccepted} />
  Accept terms
</label>`,
    examples: [{ id: "CheckboxDemo", title: "States", text: "Controlled, `indeterminate` (a mixed state for \"select all\") and disabled." }],
    keys: [["Space", "Toggles the checkbox."]],
    pattern: "A native `<input type=\"checkbox\">`. `indeterminate` sets the DOM property and `aria-checked=\"mixed\"`.",
    parts: { Checkbox: "The checkbox. Accepts every `<input>` attribute except `type`." },
    props: { "Checkbox.checked": "Controlled state: `true`, `false` or `\"indeterminate\"`." },
  },
  {
    slug: "switch",
    title: "Switch",
    group: "Forms",
    lead: "An on / off control built on a native checkbox with `role=\"switch\"`.",
    anatomy: `import { Switch } from "@/components/ui/switch";

<label>
  <Switch checked={on} onCheckedChange={setOn} />
  Airplane mode
</label>`,
    examples: [{ id: "SwitchDemo", title: "Switch", text: "The thumb travel flips in RTL." }],
    keys: [["Space", "Toggles the switch."]],
    pattern: "Follows the WAI-ARIA switch pattern with a native input, so it submits with forms.",
    parts: { Switch: "The switch. Accepts every `<input>` attribute except `type` and `role`." },
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    group: "Forms",
    lead: "A group of native radios with one tab stop, arrow-key movement and form submission.",
    anatomy: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

<RadioGroup name="density" defaultValue="comfortable" aria-label="Density">
  <label><RadioGroupItem value="compact" /> Compact</label>
  <label><RadioGroupItem value="comfortable" /> Comfortable</label>
</RadioGroup>`,
    examples: [{ id: "RadioGroupDemo", title: "Radio group", text: "Radios stay round on every skin and in the sharp shape, on purpose: a square radio looks like a checkbox." }],
    keys: [
      ["Tab", "Moves focus to the checked radio (or the first) and out of the group."],
      ["Arrow keys", "Move and select the next or previous radio. They follow the reading direction."],
      ["Space", "Selects the focused radio."],
    ],
    pattern: "A `role=\"radiogroup\"` of native radio inputs, the WAI-ARIA radio group pattern.",
    parts: { RadioGroup: "The group. Owns the value.", RadioGroupItem: "One radio. Needs a `value`." },
  },
  {
    slug: "slider",
    title: "Slider",
    group: "Forms",
    lead: "A native range input with a themed, filled track.",
    anatomy: `import { Slider } from "@/components/ui/slider";

<Slider value={volume} onValueChange={setVolume} min={0} max={100} aria-label="Volume" />`,
    examples: [{ id: "SliderDemo", title: "Slider", text: "The filled part of the track follows the value, and flips in RTL." }],
    keys: [
      ["Arrow keys", "Change the value by one step. In RTL, the left arrow increases it."],
      ["Page Up / Page Down", "Change by a larger step."],
      ["Home / End", "Jump to `min` or `max`."],
    ],
    pattern: "A native `<input type=\"range\">`: keyboard, touch and `aria-valuenow` come from the browser. This is a single-thumb slider.",
    parts: { Slider: "The slider. Accepts every `<input>` attribute except `type`, `size`, `value` and `defaultValue`." },
    props: { "Slider.value": "Controlled value (a number).", "Slider.defaultValue": "Initial value when you do not control it." },
  },
  {
    slug: "select",
    title: "Select",
    group: "Forms",
    lead: "A select-only combobox with groups, type-to-find and flip positioning. It also submits with forms.",
    anatomy: `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

<Select name="fruit" value={fruit} onValueChange={setFruit}>
  <SelectTrigger aria-label="Fruit"><SelectValue placeholder="Pick one" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
  </SelectContent>
</Select>`,
    examples: [
      { id: "SelectDemo", title: "Groups and disabled items", text: "Group items with `SelectGroup` and `SelectLabel`. The list opens in the top layer, so no parent can clip it." },
      { id: "SelectInForm", title: "In a form", text: "Give `Select` a `name` and the value is submitted through a hidden native input." },
    ],
    keys: [
      ["Enter / Space / Arrow Down", "Open the list from the trigger."],
      ["Arrow Up / Arrow Down", "Move the highlight."],
      ["Home / End", "Highlight the first or last item."],
      ["Page Up / Page Down", "Move by several items."],
      ["Type characters", "Highlight the next item that starts with them."],
      ["Enter / Space", "Choose the highlighted item."],
      ["Esc", "Close the list and return focus to the trigger."],
    ],
    pattern: "Follows the WAI-ARIA select-only combobox pattern: the trigger has `role=\"combobox\"`, the list is a listbox and focus stays on the trigger.",
    parts: {
      Select: "The root. Owns the value and the open state.",
      SelectTrigger: "The button that opens the list.",
      SelectValue: "Shows the text of the chosen item, or the placeholder.",
      SelectContent: "The list. Positions itself and flips when there is no room.",
      SelectItem: "One option. Needs a `value`.",
      SelectGroup: "Groups items under a label.",
      SelectLabel: "The label of a group.",
      SelectSeparator: "A divider between groups.",
    },
  },

  /* ------------------------------------------------------------------ Overlays */
  {
    slug: "dialog",
    title: "Dialog",
    group: "Overlays",
    lead: "A modal window built on the native `<dialog>`. The browser provides the focus trap, the inert background and Escape.",
    anatomy: `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Why the dialog is open.</DialogDescription>
    </DialogHeader>
    <DialogFooter><DialogClose asChild><Button>Done</Button></DialogClose></DialogFooter>
  </DialogContent>
</Dialog>`,
    examples: [
      { id: "DialogDemo", title: "Form dialog", text: "The trigger works through invoker commands, so it opens even before React has hydrated." },
      { id: "DialogControlled", title: "Alert dialog", text: "`role=\"alertdialog\"` for confirmations. Turn off backdrop dismissal and the close button when the user must choose." },
    ],
    keys: [
      ["Tab / Shift + Tab", "Moves focus inside the dialog; the page behind is inert."],
      ["Esc", "Closes the dialog and returns focus to the trigger."],
      ["Enter / Space on the trigger", "Opens the dialog."],
    ],
    pattern: "Follows the WAI-ARIA dialog (modal) pattern. `aria-labelledby` and `aria-describedby` are wired only when a Title or a Description exists, so there are no dangling references.",
    parts: {
      Dialog: "The root. Owns the open state.",
      DialogTrigger: "The button that opens the dialog.",
      DialogClose: "A button that closes the dialog.",
      DialogContent: "The `<dialog>` element itself, with an optional close button.",
      DialogHeader: "Groups the title and the description.",
      DialogFooter: "Holds the actions.",
      DialogTitle: "The accessible name of the dialog.",
      DialogDescription: "The accessible description of the dialog.",
    },
  },
  {
    slug: "popover",
    title: "Popover",
    group: "Overlays",
    lead: "Rich, non-modal content on a trigger, positioned in the top layer.",
    anatomy: `import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription } from "@/components/ui/popover";

<Popover>
  <PopoverTrigger asChild><Button>Open</Button></PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Title</PopoverTitle>
    <PopoverDescription>Details.</PopoverDescription>
  </PopoverContent>
</Popover>`,
    examples: [
      { id: "PopoverDemo", title: "Popover with a form", text: "Focus moves into the content when it opens and returns to the trigger when it closes." },
      { id: "PopoverPlacement", title: "Placement", text: "`side` and `align` choose the preferred spot. The popover flips and shifts to stay inside the viewport." },
    ],
    keys: [
      ["Enter / Space on the trigger", "Opens or closes the popover."],
      ["Esc", "Closes the popover. It never closes a dialog around it."],
      ["Tab", "Moves through the content; pressing outside closes it."],
    ],
    pattern: "The trigger sets `aria-expanded` and `aria-controls`. The content is a non-modal dialog and is dismissed by Escape or an outside press.",
    parts: {
      Popover: "The root. Owns the open state.",
      PopoverTrigger: "The button that toggles the popover.",
      PopoverClose: "A button that closes the popover.",
      PopoverContent: "The floating surface.",
      PopoverTitle: "The accessible name of the popover.",
      PopoverDescription: "The accessible description of the popover.",
    },
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    group: "Overlays",
    lead: "A short hint on hover or keyboard focus that meets WCAG 1.4.13: dismissible, hoverable and persistent.",
    anatomy: `import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

<Tooltip>
  <TooltipTrigger asChild><Button variant="outline">Help</Button></TooltipTrigger>
  <TooltipContent>Short hint</TooltipContent>
</Tooltip>`,
    examples: [{ id: "TooltipDemo", title: "Tooltip", text: "It opens after a short hover delay and immediately on keyboard focus. It never opens on touch, where there is no hover." }],
    keys: [
      ["Tab (focus)", "Shows the tooltip."],
      ["Esc", "Dismisses it without moving focus."],
    ],
    pattern: "The trigger gets `aria-describedby` pointing at the tooltip, which has `role=\"tooltip\"`. Use tooltips for supplementary hints only, never for essential content or interactive controls.",
    parts: { Tooltip: "The root. Sets the hover delays.", TooltipTrigger: "The element that has the tooltip. `asChild` is on by default.", TooltipContent: "The hint. Only `top` and `bottom` placement for now." },
    props: { "Tooltip.delayDuration": "Milliseconds of hover before it opens.", "Tooltip.closeDelay": "Milliseconds before it closes after the pointer leaves." },
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    group: "Overlays",
    lead: "A menu button with items, checkbox items, radio items, labels and type-to-find. No submenus yet.",
    anatomy: `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button>Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem onSelect={() => rename()}>Rename</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    examples: [
      { id: "DropdownMenuDemo", title: "Items and shortcuts", text: "`destructive` colors the item red. `onSelect` fires on click, Enter and Space." },
      { id: "DropdownMenuChoices", title: "Checkbox and radio items", text: "These keep the menu open so you can change several things; plain items close it." },
    ],
    keys: [
      ["Enter / Space / Arrow Down", "Open the menu from the trigger."],
      ["Arrow Up / Arrow Down", "Move between items."],
      ["Home / End", "First or last item."],
      ["Type characters", "Jump to the next item that starts with them."],
      ["Enter / Space", "Choose the focused item."],
      ["Esc", "Close and return focus to the trigger."],
    ],
    pattern: "Follows the WAI-ARIA menu button pattern: `role=\"menu\"`, `menuitem`, `menuitemcheckbox` and `menuitemradio`, with roving focus.",
    parts: {
      DropdownMenu: "The root.",
      DropdownMenuTrigger: "The button that opens the menu.",
      DropdownMenuContent: "The menu surface.",
      DropdownMenuItem: "An action. `onSelect` runs when it is chosen; set `destructive` for dangerous ones.",
      DropdownMenuCheckboxItem: "An item with a checked state.",
      DropdownMenuRadioGroup: "Groups radio items and owns their value.",
      DropdownMenuRadioItem: "A radio item. Needs a `value`.",
      DropdownMenuLabel: "A non-interactive heading for a group.",
      DropdownMenuSeparator: "A divider.",
      DropdownMenuShortcut: "A right-aligned shortcut hint inside an item.",
    },
    props: { "DropdownMenuItem.onSelect": "Called when the item is chosen. Call `event.preventDefault()` to keep the menu open." },
  },
  {
    slug: "toast",
    title: "Toast",
    group: "Overlays",
    lead: "Notifications you trigger from anywhere with `toast()`. One `<Toaster />`, no provider.",
    anatomy: `import { toast, Toaster } from "@/components/ui/toast";

// once, near the root of your app
<Toaster />

// anywhere: event handlers, route loaders, plain functions
toast.success("Saved", { description: "Your changes are live." });`,
    examples: [{ id: "ToastDemo", title: "Toast types", text: "The toasts of this page appear inside the preview. In your app they sit in the corner you pick with `position`." }],
    keys: [
      ["Alt + T", "Moves focus to the notifications region (the `hotkey` prop changes it)."],
      ["Tab", "Reaches a toast's action and close buttons."],
      ["Esc", "Dismisses the focused toast."],
    ],
    pattern: "One persistent live region announces new toasts politely (errors assertively). Timers pause on hover, focus and while the tab is hidden, so nothing disappears while it is being read.",
    parts: { toast: "The imperative API: `toast()`, `.success`, `.error`, `.warning`, `.info`, `.loading`, `.promise`, `.update` and `.dismiss`.", Toaster: "Renders the toasts. Mount it once." },
    props: { "Toaster.position": "Where the stack sits: `top-start`, `top-center`, `top-end`, `bottom-start`, `bottom-center` or `bottom-end`.", "Toaster.visibleToasts": "How many are shown at once; the rest wait in a queue.", "Toaster.duration": "Default milliseconds before a toast closes by itself.", "Toaster.hotkey": "Keyboard shortcut that focuses the region, or `false` to turn it off." },
  },

  /* ------------------------------------------------------------------ Layout */
  {
    slug: "card",
    title: "Card",
    group: "Layout",
    lead: "A surface with a header, content and footer. The title level is a prop, so your outline stays correct.",
    anatomy: `import { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle as="h3">Title</CardTitle>
    <CardDescription>Description</CardDescription>
    <CardAction><Button size="sm">Edit</Button></CardAction>
  </CardHeader>
  <CardContent>...</CardContent>
  <CardFooter>...</CardFooter>
</Card>`,
    examples: [{ id: "CardDemo", title: "Card", text: "`CardAction` sits at the end of the header, on the right in LTR and on the left in RTL." }],
    pattern: "A plain container. `CardTitle` renders a `div` by default; choose `as=\"h2\"`, `\"h3\"` and so on to fit the page outline.",
    parts: { Card: "The surface.", CardHeader: "Title and description, plus an optional action.", CardTitle: "The title. Pick the heading level with `as`.", CardDescription: "Secondary text under the title.", CardAction: "A control at the end of the header.", CardContent: "The body.", CardFooter: "Actions at the bottom." },
  },
  {
    slug: "tabs",
    title: "Tabs",
    group: "Layout",
    lead: "WAI-ARIA tabs with automatic or manual activation, two looks and a vertical layout.",
    anatomy: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

<Tabs defaultValue="a">
  <TabsList>
    <TabsTrigger value="a">A</TabsTrigger>
    <TabsTrigger value="b">B</TabsTrigger>
  </TabsList>
  <TabsContent value="a">Content A</TabsContent>
  <TabsContent value="b">Content B</TabsContent>
</Tabs>`,
    examples: [
      { id: "TabsDemo", title: "Pill tabs", text: "Disabled tabs are skipped by the arrow keys." },
      { id: "TabsLine", title: "Line tabs, manual activation", text: "With `activationMode=\"manual\"` the arrows only move focus; Enter or Space selects. Use it when panels are expensive to show." },
      { id: "TabsVertical", title: "Vertical", text: "`orientation=\"vertical\"` switches the arrow keys to Up and Down." },
    ],
    keys: [
      ["Tab", "Moves focus into the tab list (to the selected tab), then to the panel."],
      ["Arrow Left / Arrow Right", "Move between tabs (Up / Down when vertical). They follow the reading direction."],
      ["Home / End", "First or last tab."],
      ["Enter / Space", "Select the focused tab (manual activation)."],
    ],
    pattern: "Follows the WAI-ARIA tabs pattern: `tablist`, `tab` and `tabpanel`, with `aria-selected` and `aria-controls`.",
    parts: { Tabs: "The root. Owns the selected value.", TabsList: "Holds the triggers. `variant` is `pill` or `line`.", TabsTrigger: "One tab. Needs a `value`.", TabsContent: "The panel of one tab. Needs the same `value`." },
  },
  {
    slug: "accordion",
    title: "Accordion",
    group: "Layout",
    lead: "Stacked sections that open and close. Height animates in CSS only, and closed content is unreachable.",
    anatomy: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

<Accordion type="single" collapsible>
  <AccordionItem value="a">
    <AccordionTrigger>Question</AccordionTrigger>
    <AccordionContent>Answer</AccordionContent>
  </AccordionItem>
</Accordion>`,
    examples: [
      { id: "AccordionSingle", title: "Single", text: "One item open at a time. Add `collapsible` to let the user close the open one." },
      { id: "AccordionMultiple", title: "Multiple", text: "`type=\"multiple\"` takes and returns an array of values." },
    ],
    keys: [
      ["Enter / Space", "Opens or closes the focused section."],
      ["Tab", "Moves to the next focusable element."],
      ["Arrow Up / Arrow Down", "Move focus between section headers."],
      ["Home / End", "First or last header."],
    ],
    pattern: "Follows the WAI-ARIA accordion pattern: each trigger is a button inside a heading (`headingLevel`, default 3) with `aria-expanded` and `aria-controls`.",
    parts: { Accordion: "The root. `type` is `single` or `multiple`.", AccordionItem: "One section. Needs a `value`.", AccordionTrigger: "The header button.", AccordionContent: "The collapsible panel." },
    extraProps: {
      Accordion: [
        ["type", '"single" | "multiple"', "", "Required. Decides whether `value` is a string or an array."],
        ["value / defaultValue", "string | string[]", "", "Controlled or initial value. For `single`, `\"\"` means everything is closed."],
        ["onValueChange", "(value) => void", "", "Called with the new value."],
        ["collapsible", "boolean", "false", "`single` only. Allow closing the open item."],
        ["headingLevel", "2 | 3 | 4 | 5 | 6", "3", "Heading level wrapped around each trigger."],
        ["disabled", "boolean", "false", "Disables every item."],
      ],
    },
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    group: "Layout",
    lead: "One region that shows and hides, with a CSS-only height animation. Accordion is built on it.",
    anatomy: `import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";

<Collapsible>
  <CollapsibleTrigger asChild><Button>Toggle</Button></CollapsibleTrigger>
  <CollapsibleContent>Hidden content</CollapsibleContent>
</Collapsible>`,
    examples: [{ id: "CollapsibleDemo", title: "Controlled", text: "The height animates from `0fr` to `1fr` on a grid, with no measuring script. Closed content cannot be focused." }],
    keys: [["Enter / Space on the trigger", "Opens or closes the region."]],
    pattern: "The trigger is a button with `aria-expanded` and `aria-controls`; closed content is `hidden` from the accessibility tree.",
    parts: { Collapsible: "The root. Owns the open state.", CollapsibleTrigger: "The button that toggles it.", CollapsibleContent: "The region that shows and hides." },
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    group: "Layout",
    lead: "A native scroll container with themed scrollbars and optional edge fades. CSS only.",
    anatomy: `import { ScrollArea } from "@/components/ui/scroll-area";

<ScrollArea label="Release notes" fade style={{ height: 160 }}>
  ...
</ScrollArea>`,
    examples: [{ id: "ScrollAreaDemo", title: "Vertical with fades", text: "`fade` draws a soft edge where there is more to scroll, using scroll-driven animations. Without browser support there is simply no fade." }],
    keys: [["Arrow keys / Page Up / Page Down", "Scroll the area when it has focus (`focusable`)."]],
    pattern: "A real scroll container, so touch, wheel and keyboard scrolling are native. It is focusable and labelled (`label`) so keyboard users can scroll it.",
    parts: { ScrollArea: "The scroll container." },
  },
  {
    slug: "aspect-ratio",
    title: "Aspect Ratio",
    group: "Layout",
    lead: "Keeps a box at a fixed ratio using the native `aspect-ratio` property.",
    anatomy: `import { AspectRatio } from "@/components/ui/aspect-ratio";

<AspectRatio ratio={16 / 9}>
  <img src="..." alt="..." />
</AspectRatio>`,
    examples: [{ id: "AspectRatioDemo", title: "Ratios", text: "Images and videos inside fill the box; `fit` picks `cover`, `contain` or `fill`." }],
    pattern: "Purely presentational: no role and no ARIA. The content inside carries its own semantics (give images an `alt`).",
    parts: { AspectRatio: "The box." },
  },
  {
    slug: "separator",
    title: "Separator",
    group: "Layout",
    lead: "A thin line that divides content. Decorative by default, so screen readers skip it.",
    anatomy: `import { Separator } from "@/components/ui/separator";

<Separator />
<Separator orientation="vertical" />`,
    examples: [{ id: "SeparatorDemo", title: "Horizontal and vertical", text: "Set `decorative={false}` when the line really separates sections, to expose `role=\"separator\"`." }],
    pattern: "`decorative` (the default) renders `role=\"none\"`. Otherwise it is a `separator` with `aria-orientation`.",
    parts: { Separator: "The line." },
  },

  /* ------------------------------------------------------------------ Navigation */
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    group: "Navigation",
    lead: "A trail of links that shows where the current page sits, as a labelled landmark.",
    anatomy: `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";

<Breadcrumb>
  <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
  <BreadcrumbSeparator />
  <BreadcrumbItem><BreadcrumbPage>Current</BreadcrumbPage></BreadcrumbItem>
</Breadcrumb>`,
    examples: [{ id: "BreadcrumbDemo", title: "With an ellipsis", text: "The separators are decorative and flip in RTL. `BreadcrumbEllipsis` stands for collapsed levels and has a translatable label." }],
    pattern: "A `nav` landmark with an `aria-label` (translatable) and an ordered list. The current page is marked with `aria-current=\"page\"`.",
    parts: { Breadcrumb: "The `nav` landmark.", BreadcrumbItem: "One level of the trail.", BreadcrumbLink: "A link to a parent page. Use `asChild` with router links.", BreadcrumbPage: "The current page, not a link.", BreadcrumbSeparator: "The divider between levels.", BreadcrumbEllipsis: "Stands for hidden levels." },
  },
  {
    slug: "pagination",
    title: "Pagination",
    group: "Navigation",
    lead: "Page navigation with a smart range. Use buttons for client state or real links for SEO.",
    anatomy: `import { PaginationNav } from "@/components/ui/pagination";

<PaginationNav page={page} pageCount={20} onPageChange={setPage} />

// real links (server rendered, open in a new tab)
<PaginationNav page={3} pageCount={20} renderHref={(p) => "?page=" + p} />`,
    examples: [{ id: "PaginationDemo", title: "Pagination", text: "`siblingCount` and `boundaryCount` control how many neighbours and edge pages show. The range logic is the pure function `getPaginationRange`." }],
    keys: [["Tab", "Moves between the page controls."], ["Enter / Space", "Goes to the focused page."]],
    pattern: "A `nav` landmark with a list; the current page has `aria-current=\"page\"`. All text, including \"Page 3\", comes from the `labels` prop.",
    parts: { PaginationNav: "The ready-made control: previous, pages with ellipses, next.", Pagination: "The `nav` landmark, for building your own.", PaginationContent: "The list.", PaginationItem: "A list item.", PaginationLink: "One page. `isActive` marks the current one.", PaginationPrevious: "The previous button.", PaginationNext: "The next button.", PaginationEllipsis: "The gap between page groups.", getPaginationRange: "A pure function returning the items to show for a page and a page count." },
  },
  {
    slug: "stepper",
    title: "Stepper",
    group: "Navigation",
    lead: "A progress indicator for multi-step flows, as a real ordered list.",
    anatomy: `import { Stepper, StepperItem } from "@/components/ui/stepper";

<Stepper current={2}>
  <StepperItem step={1} title="Account" />
  <StepperItem step={2} title="Plan" description="Pick a tier" />
  <StepperItem step={3} title="Payment" />
</Stepper>`,
    examples: [{ id: "StepperDemo", title: "Clickable steps", text: "Completed steps get a check mark. Pass `onStepClick` to let people go back to a finished step." }],
    keys: [["Tab", "Moves between clickable steps (when `onStepClick` is set)."], ["Enter / Space", "Goes to the step."]],
    pattern: "An `<ol>` so the number of steps is announced. The current step has `aria-current=\"step\"`; state words such as \"completed\" come from the `labels` prop.",
    parts: { Stepper: "The ordered list. `current` is the active step, starting at 1.", StepperItem: "One step. Needs `step` and `title`." },
  },

  /* ------------------------------------------------------------------ Feedback */
  {
    slug: "alert",
    title: "Alert",
    group: "Feedback",
    lead: "A callout for a message in the page. It is silent until you opt into a live announcement.",
    anatomy: `import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

<Alert variant="destructive" live="assertive">
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>Your card was declined.</AlertDescription>
</Alert>`,
    examples: [
      { id: "AlertVariants", title: "Variants", text: "Static by default (no `role`), so a page full of notes does not interrupt screen reader users. Use `live` for messages that appear after an action." },
      { id: "AlertDismissible", title: "Dismissible", text: "`onDismiss` adds a close button. Its label is the `dismissLabel` prop." },
    ],
    pattern: "`live=\"polite\"` renders `role=\"status\"`, `live=\"assertive\"` renders `role=\"alert\"`. `off` (the default) adds no role.",
    parts: { Alert: "The container.", AlertTitle: "The heading of the message.", AlertDescription: "The body text." },
  },
  {
    slug: "progress",
    title: "Progress",
    group: "Feedback",
    lead: "A bar that shows how far a task is, or that something is happening when you cannot tell.",
    anatomy: `import { Progress } from "@/components/ui/progress";

<Progress value={60} aria-label="Upload" />
<Progress value={null} aria-label="Loading" />   {/* indeterminate */}`,
    examples: [{ id: "ProgressDemo", title: "Determinate and indeterminate", text: "`value={null}` makes it indeterminate and removes `aria-valuenow`, as the pattern requires. `getValueLabel` gives a readable value such as \"60 percent\"." }],
    pattern: "`role=\"progressbar\"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`. Give it an `aria-label` or `aria-labelledby`.",
    parts: { Progress: "The bar." },
  },
  {
    slug: "spinner",
    title: "Spinner",
    group: "Feedback",
    lead: "A loading indicator with a translatable label.",
    anatomy: `import { Spinner } from "@/components/ui/spinner";

<Spinner label="Loading results" />
<Spinner decorative />   {/* next to text that already says "Loading" */}`,
    examples: [{ id: "SpinnerDemo", title: "Sizes and inside a button", text: "Use `decorative` when text next to the spinner already says what is happening, so it is not announced twice." }],
    pattern: "`role=\"status\"` with a visually hidden label. `decorative` hides it from assistive technology.",
    parts: { Spinner: "The spinner." },
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    group: "Feedback",
    lead: "A placeholder shape that pulses while content loads.",
    anatomy: `import { Skeleton } from "@/components/ui/skeleton";

<Skeleton style={{ height: 14, width: "70%" }} />
<Skeleton circle style={{ width: 48, height: 48 }} />`,
    examples: [{ id: "SkeletonDemo", title: "Skeleton", text: "Size it with your own CSS or classes. The pulse stops when the user prefers reduced motion." }],
    pattern: "Purely decorative and hidden from assistive technology. Announce loading on the container instead (`aria-busy`) or with a Spinner label.",
    parts: { Skeleton: "The placeholder. `circle` makes it round." },
  },
  {
    slug: "empty-state",
    title: "Empty State",
    group: "Feedback",
    lead: "What to show when a list or a page has nothing yet: an icon, a message and the next step.",
    anatomy: `import { EmptyState, EmptyStateIcon, EmptyStateTitle, EmptyStateDescription, EmptyStateActions } from "@/components/ui/empty-state";

<EmptyState>
  <EmptyStateIcon>📭</EmptyStateIcon>
  <EmptyStateTitle>No messages yet</EmptyStateTitle>
  <EmptyStateDescription>They show up here.</EmptyStateDescription>
  <EmptyStateActions><Button>Write one</Button></EmptyStateActions>
</EmptyState>`,
    examples: [{ id: "EmptyStateDemo", title: "Empty state", text: "The title level is a prop (`as`, default `h3`) so the outline stays correct." }],
    pattern: "Plain content. The icon is hidden from assistive technology; the title and description carry the message.",
    parts: { EmptyState: "The container.", EmptyStateIcon: "A decorative icon area.", EmptyStateTitle: "The headline. Pick the level with `as`.", EmptyStateDescription: "Supporting text.", EmptyStateActions: "The buttons for the next step." },
  },
  {
    slug: "badge",
    title: "Badge",
    group: "Feedback",
    lead: "A small label for a status, a count or a category.",
    anatomy: `import { Badge } from "@/components/ui/badge";

<Badge variant="outline">Beta</Badge>`,
    examples: [{ id: "BadgeDemo", title: "Variants", text: "`asChild` turns a badge into a link or button when it has to be clickable." }],
    pattern: "A plain `<span>`. Do not rely on colour alone to carry the meaning: include the word.",
    parts: { Badge: "The label." },
  },
  {
    slug: "avatar",
    title: "Avatar",
    group: "Feedback",
    lead: "A user image with a fallback. The image is preloaded, so a broken picture never flashes.",
    anatomy: `import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

<Avatar>
  <AvatarImage src="/me.png" alt="Moein" />
  <AvatarFallback>MM</AvatarFallback>
</Avatar>`,
    examples: [
      { id: "AvatarDemo", title: "Sizes and fallback", text: "The second avatar has an image. The others have none, so the fallback shows. The fallback also appears when an image fails to load." },
      { id: "AvatarGroupDemo", title: "Group", text: "Avatars overlap, and the overlap mirrors in RTL." },
    ],
    pattern: "`AvatarImage` requires an `alt` (use `\"\"` only if the name is written next to it). The fallback is plain text.",
    parts: { Avatar: "The frame. `size` is `sm`, `md`, `lg` or `xl`.", AvatarImage: "Renders only after the image has loaded.", AvatarFallback: "Shown while loading or when the image fails. `delayMs` avoids a flash.", AvatarGroup: "Overlaps several avatars." },
  },
  {
    slug: "kbd",
    title: "Kbd",
    group: "Feedback",
    lead: "Shows a keyboard key or shortcut, with the native `<kbd>` element.",
    anatomy: `import { Kbd } from "@/components/ui/kbd";

Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>`,
    examples: [{ id: "KbdDemo", title: "Kbd", text: "Put each key in its own `Kbd` so assistive technology reads them as separate keys." }],
    pattern: "The native `<kbd>` element, which already has the right meaning.",
    parts: { Kbd: "The key cap." },
  },
];

/* ------------------------------------------------------------------ assembling */

const budget = (n?: number) => (n ? (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")} KB` : `${n} B`) : "");

function apiBlocks(spec: Spec): Block[] {
  const api = uiApi[spec.slug];
  const out: Block[] = [];
  if (!api) return out;
  const parts: UiPart[] = api.parts;
  for (const part of parts) {
    const doc = part.doc || spec.parts?.[part.name] || "";
    const rows: [string, string, string, string][] = spec.extraProps?.[part.name]
      ? spec.extraProps[part.name]!
      : part.props.map(([name, type, def, d]) => [
          name,
          type,
          def,
          d || spec.props?.[`${part.name}.${name}`] || spec.props?.[name] || COMMON[name] || "",
        ]);
    const attrs = part.element ? `Also accepts every attribute of a \`${ELEMENT[part.element] ?? `<${part.element}>`}\`.` : "";
    out.push({ t: "h3", text: part.name });
    const text = [spec.parts?.[part.name] ?? doc, rows.length ? "" : "", attrs].filter(Boolean).join(" ");
    if (text) out.push({ t: "p", text });
    if (rows.length) out.push({ t: "api", rows, caption: `${part.name} props` });
  }
  return out;
}

function build(spec: Spec): DocPage {
  const api = uiApi[spec.slug];
  const [first, ...rest] = spec.examples;
  const files = api?.files?.length ? api.files.map((f) => `\`${f}\``).join(", ") : "";
  const deps = api?.deps?.length ? api.deps.map((d) => `\`${d}\``).join(", ") : "";
  const js = budget(api?.budget.gzipJs);
  const css = budget(api?.budget.gzipCss);

  const sections: DocPage["sections"] = [
    { id: "preview", title: "Preview", blocks: [{ t: "demo", id: first!.id }, { t: "p", text: first!.text }] },
    {
      id: "installation",
      title: "Installation",
      blocks: [
        { t: "code", lang: "bash", code: `npx @moeinmnia/ui add ${spec.slug}` },
        {
          t: "p",
          text: [
            files && `Copies ${files} into your components folder`,
            deps && `, plus the primitives it needs (${deps})`,
            ".",
            js && ` Size budget: ${js} of JavaScript${css ? ` and ${css} of CSS` : ""}, gzipped, checked in CI.`,
          ]
            .filter(Boolean)
            .join(""),
        },
      ],
    },
    {
      id: "usage",
      title: "Usage",
      blocks: [{ t: "code", code: spec.anatomy }, ...(spec.notes ?? []).map((text): Block => ({ t: "note", text }))],
    },
  ];

  if (rest.length)
    sections.push({
      id: "examples",
      title: "Examples",
      blocks: rest.flatMap((e): Block[] => [{ t: "demo", id: e.id, title: e.title, text: e.text }]),
    });

  sections.push({ id: "api", title: "API reference", blocks: apiBlocks(spec) });

  const a11y: Block[] = [];
  if (spec.pattern) a11y.push({ t: "p", text: spec.pattern });
  if (api?.a11y.length) a11y.push({ t: "list", items: api.a11y });
  if (spec.keys?.length) {
    a11y.push({ t: "h3", text: "Keyboard interactions" });
    a11y.push({ t: "api", head: ["Key", "", "", "Behavior"], rows: spec.keys.map(([k, d]) => [k, "", "", d]), caption: "Keyboard interactions" });
  }
  sections.push({ id: "accessibility", title: "Accessibility", blocks: a11y });

  return { slug: spec.slug, title: spec.title, group: spec.group, lead: lead(spec.lead), sections };
}

export const uiComponentDocs: DocPage[] = specs.map(build);
