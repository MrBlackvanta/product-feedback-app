"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type DeleteDialogProps = {
  heading: string;
  detail: ReactNode;
  confirmLabel: string;
  open: boolean;
  busy?: boolean;
  trouble?: string;
  onConfirm: () => void;
  onClose: () => void;
};

export default function DeleteDialog({
  heading,
  detail,
  confirmLabel,
  open,
  busy,
  trouble,
  onConfirm,
  onClose,
}: DeleteDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;

    if (open) {
      element.showModal();
      cancel.current?.focus();
    } else if (element.open) {
      element.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-heading`}
      aria-describedby={`${id}-detail`}
      onClose={onClose}
      onClick={(clicked) => {
        if (clicked.target === dialog.current) onClose();
      }}
      className="v-dialog"
    >
      <div className="v-dialog-panel">
        <h2 id={`${id}-heading`} className="text-h3 font-bold md:text-h2">
          {heading}
        </h2>

        <p
          id={`${id}-detail`}
          className="mt-4 text-body-2 text-ink-muted md:text-body-1"
        >
          {detail}
        </p>

        {trouble && (
          <p role="alert" className="v-field-error">
            {trouble}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-4 md:mt-8 md:flex-row md:justify-end">
          <button
            ref={cancel}
            type="button"
            disabled={busy}
            onClick={onClose}
            className="v-btn-neutral"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="v-btn-danger"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
