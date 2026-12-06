"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./button";

type DialogProps = {
  children: ReactNode;
  description: string;
  onClose: () => void;
  open: boolean;
  title: string;
};

export function Dialog({ children, description, onClose, open, title }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog aria-describedby={descriptionId} aria-labelledby={titleId} className="dialog" onCancel={onClose} onClose={onClose} ref={dialogRef}>
      <div className="dialog__header">
        <div><h2 id={titleId}>{title}</h2><p id={descriptionId}>{description}</p></div>
        <Button aria-label="Close dialog" onClick={onClose} size="sm" type="button" variant="quiet"><X aria-hidden="true" size={18} /></Button>
      </div>
      <div className="dialog__body">{children}</div>
    </dialog>
  );
}
