import { createPortal } from "react-dom";
import useMountTransition from "../../hooks/useMountTransition";
import useOverlay from "../../hooks/useOverlay";
import Backdrop from "./Backdrop";
import CloseButton from "./CloseButton";

/**
 * Responsive modal:
 *  - phone  → bottom sheet that slides up
 *  - ≥640px → centred dialog that fades + scales in
 */
export default function Modal({ open, onClose, title, subtitle, icon, footer, children, maxWidth = "sm:max-w-[520px]" }) {
  const { mounted, visible } = useMountTransition(open, 300);
  useOverlay(open, onClose);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <Backdrop visible={visible} onClick={onClose} />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={[
          "relative flex max-h-[92vh] w-full flex-col overflow-hidden bg-white shadow-[0_24px_64px_rgba(23,23,43,0.28)]",
          "rounded-t-3xl sm:rounded-[20px]",
          "transition-all duration-300 ease-out",
          maxWidth,
          visible
            ? "translate-y-0 sm:scale-100 sm:opacity-100"
            : "translate-y-full sm:translate-y-4 sm:scale-95 sm:opacity-0",
        ].join(" ")}
      >
        {/* drag handle (phone only) */}
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-line-strong sm:hidden" aria-hidden="true" />

        <header className="flex items-start justify-between gap-4 px-5 pt-4 sm:px-6 sm:pt-6">
          <div className="flex min-w-0 items-center gap-3.5">
            {icon && (
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary-soft text-xl" aria-hidden="true">
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <h2 id="modal-title" className="text-xl font-bold leading-7 sm:text-[22px]">
                {title}
              </h2>
              {subtitle && <p className="mt-0.5 text-sm leading-5 text-muted">{subtitle}</p>}
            </div>
          </div>
          <CloseButton onClick={onClose} />
        </header>

        <div className="overflow-y-auto px-5 pb-6 pt-5 sm:px-6">{children}</div>

        {footer && (
          <footer className="flex flex-col-reverse gap-3 border-t border-line-soft bg-subtle px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            {footer}
          </footer>
        )}
      </section>
    </div>,
    document.body
  );
}
