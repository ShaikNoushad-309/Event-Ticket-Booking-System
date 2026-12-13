import { createPortal } from "react-dom";
import useMountTransition from "../../hooks/useMountTransition";
import useOverlay from "../../hooks/useOverlay";
import Backdrop from "./Backdrop";

/** Slide-in panel from the left or right (mobile menu, filters). */
export default function Drawer({ open, onClose, side = "right", label, width = "w-[316px]", children }) {
  const { mounted, visible } = useMountTransition(open, 300);
  useOverlay(open, onClose);

  if (!mounted) return null;

  const position = side === "right" ? "right-0" : "left-0";
  const hidden = side === "right" ? "translate-x-full" : "-translate-x-full";
  const shadow = side === "right" ? "shadow-[-12px_0_32px_rgba(23,23,43,0.18)]" : "shadow-[12px_0_32px_rgba(23,23,43,0.18)]";

  return createPortal(
    <div className="fixed inset-0 z-50">
      <Backdrop visible={visible} onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`absolute inset-y-0 ${position} flex max-w-[86vw] flex-col bg-white ${width} ${shadow} transition-transform duration-300 ease-out ${
          visible ? "translate-x-0" : hidden
        }`}
      >
        {children}
      </aside>
    </div>,
    document.body
  );
}
