"use client";

import { useState } from "react";

import "../css/forms.css";
import { Input } from "../../ui-lib/input";
import { Label } from "../../ui-lib/label";
import { Button } from "../../ui-lib/button";
import { Slider } from "../../ui-lib/slider";
import { Switch } from "../../ui-lib/switch";
import { Checkbox } from "../../ui-lib/checkbox";
import { Textarea } from "../../ui-lib/textarea";
import { NumberInput } from "../../ui-lib/number-input";
import { PasswordInput } from "../../ui-lib/password-input";
import { RadioGroup, RadioGroupItem } from "../../ui-lib/radio-group";
import { Field, FieldDescription, FieldError, FieldLabel } from "../../ui-lib/field";
import { InputGroup, InputGroupAddon, InputGroupButton } from "../../ui-lib/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "../../ui-lib/select";

export function FieldDemo() {
  const [email, setEmail] = useState("");
  const invalid = email !== "" && !email.includes("@");

  return (
    <div className="w-full max-w-sm">
      <Field invalid={invalid} required>
        <FieldLabel>Email</FieldLabel>
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        <FieldDescription>We only use it to send the receipt.</FieldDescription>
        {invalid && <FieldError>Enter a valid email address.</FieldError>}
      </Field>
    </div>
  );
}

export function FieldHorizontal() {
  return (
    <div className="w-full max-w-sm">
      <Field orientation="horizontal">
        <Switch defaultChecked />
        <FieldLabel>Send me product updates</FieldLabel>
      </Field>
    </div>
  );
}

export function LabelDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="label-name">Full name</Label>
      <Input id="label-name" placeholder="Moein" />
    </div>
  );
}

export function InputSizes() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input size="sm" placeholder="Small" aria-label="Small" />
      <Input placeholder="Medium (default)" aria-label="Medium" />
      <Input size="lg" placeholder="Large" aria-label="Large" />
      <Input disabled placeholder="Disabled" aria-label="Disabled" />
    </div>
  );
}

export function TextareaDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Textarea placeholder="Fixed height" aria-label="Fixed height" />
      <Textarea autoResize placeholder="Grows as you type" aria-label="Auto resize" />
    </div>
  );
}

export function InputGroupDemo() {
  const [value, setValue] = useState("moeinmnia");

  return (
    <div className="grid w-full max-w-sm gap-3">
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <Input aria-label="Domain" placeholder="example.com" />
      </InputGroup>
      <InputGroup>
        <Input aria-label="Username" value={value} onChange={(e) => setValue(e.target.value)} />
        {value && (
          <InputGroupAddon>
            <InputGroupButton aria-label="Clear" onClick={() => setValue("")}>
              ✕
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
    </div>
  );
}

export function PasswordInputDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="pw">Password</Label>
      <PasswordInput id="pw" defaultValue="correct horse" />
    </div>
  );
}

export function NumberInputDemo() {
  const [qty, setQty] = useState<number | null>(2);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="qty">Quantity (1 to 10)</Label>
      <NumberInput id="qty" value={qty} onValueChange={setQty} min={1} max={10} />
      <span className="text-xs opacity-70">Value: {qty ?? "empty"}. Persian digits (۱۲۳) work too.</span>
    </div>
  );
}

export function CheckboxDemo() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="grid gap-3">
      <label className="flex items-center gap-2">
        <Checkbox checked={accepted} onCheckedChange={setAccepted} />
        Accept terms and conditions
      </label>
      <label className="flex items-center gap-2">
        <Checkbox defaultChecked="indeterminate" />
        Select all (indeterminate)
      </label>
      <label className="flex items-center gap-2 opacity-70">
        <Checkbox disabled />
        Disabled
      </label>
    </div>
  );
}

export function SwitchDemo() {
  const [on, setOn] = useState(true);

  return (
    <div className="grid gap-3">
      <label className="flex items-center gap-3">
        <Switch checked={on} onCheckedChange={setOn} />
        Airplane mode is {on ? "on" : "off"}
      </label>
      <label className="flex items-center gap-3">
        <Switch size="sm" />
        Small
      </label>
    </div>
  );
}

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Density">
      <label className="flex items-center gap-2">
        <RadioGroupItem value="compact" />
        Compact
      </label>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="comfortable" />
        Comfortable
      </label>
      <label className="flex items-center gap-2">
        <RadioGroupItem value="spacious" />
        Spacious
      </label>
    </RadioGroup>
  );
}

export function SliderDemo() {
  const [volume, setVolume] = useState(40);

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className="flex justify-between">
        <Label htmlFor="volume">Volume</Label>
        <span>{volume}</span>
      </div>
      <Slider id="volume" value={volume} onValueChange={setVolume} />
    </div>
  );
}

export function SelectDemo() {
  return (
    <Select defaultValue="apple">
      <SelectTrigger aria-label="Fruit" style={{ width: 220 }}>
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="leek" disabled>
            Leek (sold out)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function SelectInForm() {
  const [sent, setSent] = useState("");

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(String(new FormData(e.currentTarget).get("plan")));
      }}
    >
      <Select name="plan" required>
        <SelectTrigger aria-label="Plan">
          <SelectValue placeholder="Choose a plan" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
        </SelectContent>
      </Select>
      <Button type="submit">Submit</Button>
      {sent && <span>Submitted: {sent}</span>}
    </form>
  );
}
