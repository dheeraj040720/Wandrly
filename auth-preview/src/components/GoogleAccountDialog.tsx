import { useEffect, useRef } from "react";
import { AUTH_COPY } from "../constants";
import { Icon } from "./Icon";

type GoogleAccountDialogProps = {
  open: boolean;
  onClose: () => void;
  onContinue: () => void;
};

export function GoogleAccountDialog({ open, onClose, onContinue }: GoogleAccountDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      aria-labelledby="google-dialog-title"
      aria-describedby="google-dialog-description"
      className="wandrly-auth__google-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      ref={dialogRef}
    >
      <div className="wandrly-auth__google-dialog-head">
        <span aria-hidden="true" className="wandrly-auth__google-badge">G</span>
        <button aria-label={AUTH_COPY.common.closeDialog} className="wandrly-auth__dialog-close" onClick={onClose} type="button">×</button>
      </div>
      <h2 id="google-dialog-title">{AUTH_COPY.common.googleDialogTitle}</h2>
      <p id="google-dialog-description">{AUTH_COPY.common.googleDialogDescription}</p>
      <button className="wandrly-auth__google-account" onClick={onContinue} type="button">
        <span className="wandrly-auth__google-avatar"><Icon name="user" /></span>
        <span>
          <strong>{AUTH_COPY.common.googleDemoName}</strong>
          <small>{AUTH_COPY.common.googleDemoEmail}</small>
        </span>
      </button>
      <button className="btn btn--outline btn--block" onClick={onClose} type="button">{AUTH_COPY.common.googleCancel}</button>
    </dialog>
  );
}
