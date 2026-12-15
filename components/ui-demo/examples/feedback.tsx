"use client";

import { useEffect, useState } from "react";

import "../css/feedback.css";
import { Kbd } from "../../ui-lib/kbd";
import { Badge } from "../../ui-lib/badge";
import { Button } from "../../ui-lib/button";
import { Spinner } from "../../ui-lib/spinner";
import { Progress } from "../../ui-lib/progress";
import { Skeleton } from "../../ui-lib/skeleton";
import { PaginationNav } from "../../ui-lib/pagination";
import { Stepper, StepperItem } from "../../ui-lib/stepper";
import { Alert, AlertDescription, AlertTitle } from "../../ui-lib/alert";
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "../../ui-lib/avatar";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "../../ui-lib/empty-state";
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "../../ui-lib/breadcrumb";

export function AlertVariants() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>A new version is available.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Saved</AlertTitle>
        <AlertDescription>Your profile was updated.</AlertDescription>
      </Alert>
      <Alert variant="destructive" live="assertive">
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>Your card was declined. This one is announced right away.</AlertDescription>
      </Alert>
    </div>
  );
}

export function AlertDismissible() {
  const [show, setShow] = useState(true);

  if (!show) return <Button variant="outline" onClick={() => setShow(true)}>Show the alert again</Button>;

  return (
    <div className="w-full max-w-md">
      <Alert variant="info" onDismiss={() => setShow(false)}>
        <AlertTitle>Maintenance</AlertTitle>
        <AlertDescription>The site is read-only on Sunday from 02:00 to 03:00.</AlertDescription>
      </Alert>
    </div>
  );
}

export function ProgressDemo() {
  const [value, setValue] = useState(15);

  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 10)), 700);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid w-full max-w-sm gap-4">
      <Progress value={value} aria-label="Upload" />
      <Progress value={null} size="sm" aria-label="Loading" />
    </div>
  );
}

export function SpinnerDemo() {
  return (
    <>
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" label="Loading results" />
      <Button disabled>
        <Spinner size="sm" decorative /> Please wait
      </Button>
    </>
  );
}

export function SkeletonDemo() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <Skeleton circle style={{ width: 48, height: 48 }} />
      <div className="grid flex-1 gap-2">
        <Skeleton style={{ height: 14, width: "70%" }} />
        <Skeleton style={{ height: 14, width: "45%" }} />
      </div>
    </div>
  );
}

export function EmptyStateDemo() {
  return (
    <EmptyState>
      <EmptyStateIcon>📭</EmptyStateIcon>
      <EmptyStateTitle>No messages yet</EmptyStateTitle>
      <EmptyStateDescription>When someone writes to you, the conversation shows up here.</EmptyStateDescription>
      <EmptyStateActions>
        <Button>Write a message</Button>
        <Button variant="outline">Import contacts</Button>
      </EmptyStateActions>
    </EmptyState>
  );
}

export function BadgeDemo() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </>
  );
}

export function AvatarDemo() {
  return (
    <>
      <Avatar size="sm">
        <AvatarFallback>MM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/ui-demo/avatar.svg" alt="Moein" />
        <AvatarFallback>MM</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <Avatar size="xl">
        <AvatarFallback>XL</AvatarFallback>
      </Avatar>
    </>
  );
}

export function AvatarGroupDemo() {
  return (
    <AvatarGroup aria-label="Project members">
      {["AB", "CD", "EF", "+3"].map((name) => (
        <Avatar key={name}>
          <AvatarFallback>{name}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  );
}

export function KbdDemo() {
  return (
    <>
      <span>
        Search with <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
      </span>
      <span>
        Close with <Kbd>Esc</Kbd>
      </span>
    </>
  );
}

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbEllipsis />
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Components</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}

export function PaginationDemo() {
  const [page, setPage] = useState(6);

  return (
    <div className="grid justify-items-center gap-3">
      <PaginationNav page={page} pageCount={20} onPageChange={setPage} />
      <span className="opacity-70">Page {page} of 20</span>
    </div>
  );
}

export function StepperDemo() {
  const [step, setStep] = useState(2);

  return (
    <div className="grid w-full max-w-xl gap-6">
      <Stepper current={step} onStepClick={setStep}>
        <StepperItem step={1} title="Account" description="Your details" />
        <StepperItem step={2} title="Plan" description="Pick a tier" />
        <StepperItem step={3} title="Payment" description="Card or invoice" />
      </Stepper>
      <div className="flex gap-2">
        <Button variant="outline" disabled={step <= 1} onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button disabled={step >= 4} onClick={() => setStep(step + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
