"use client";

import { useState } from "react";

import "../css/overlays.css";
import { Input } from "../../ui-lib/input";
import { Label } from "../../ui-lib/label";
import { Button } from "../../ui-lib/button";
import { toast, Toaster } from "../../ui-lib/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../ui-lib/tooltip";
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "../../ui-lib/popover";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../ui-lib/dialog";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from "../../ui-lib/dropdown-menu";

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here. Click save when you are done.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="dlg-name">Name</Label>
          <Input id="dlg-name" defaultValue="Moein" />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save changes</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DialogControlled() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete project</Button>
      <span>{open ? "Dialog is open" : "Dialog is closed"}</span>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent role="alertdialog" dismissOnBackdrop={false} showClose={false}>
          <DialogHeader>
            <DialogTitle>Delete this project?</DialogTitle>
            <DialogDescription>This cannot be undone. All files will be removed.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Keep it
            </Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Dimensions</Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Dimensions</PopoverTitle>
        <PopoverDescription>Set the size of the layer.</PopoverDescription>
        <div className="mt-3 grid gap-2">
          <Label htmlFor="pop-w">Width</Label>
          <Input id="pop-w" defaultValue="100%" />
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function PopoverPlacement() {
  return (
    <>
      {(["top", "bottom"] as const).flatMap((side) =>
        (["start", "end"] as const).map((align) => (
          <Popover key={`${side}-${align}`}>
            <PopoverTrigger asChild>
              <Button variant="outline">
                {side} / {align}
              </Button>
            </PopoverTrigger>
            <PopoverContent side={side} align={align}>
              <PopoverTitle>
                {side}, aligned to the {align}
              </PopoverTitle>
              <PopoverDescription>It flips to the other side when there is no room.</PopoverDescription>
            </PopoverContent>
          </Popover>
        )),
      )}
    </>
  );
}

export function TooltipDemo() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover or focus me</Button>
        </TooltipTrigger>
        <TooltipContent>Add to library</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Below</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Shown under the button</TooltipContent>
      </Tooltip>
    </>
  );
}

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">My account</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Signed in as moein</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Settings <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>Billing</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DropdownMenuChoices() {
  const [bookmarks, setBookmarks] = useState(true);
  const [sort, setSort] = useState("name");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">View</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
          Show bookmarks
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ToastDemo() {
  return (
    <>
      <Toaster />
      <Button variant="outline" onClick={() => toast("Event created")}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Saved", { description: "Your changes are live." })}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.error("Could not save", { description: "Check your connection." })}>
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("File moved", { action: { label: "Undo", onClick: () => toast.info("Move undone") } })
        }
      >
        With action
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1600)), {
            loading: "Uploading",
            success: "Upload complete",
            error: "Upload failed",
          })
        }
      >
        Promise
      </Button>
    </>
  );
}
