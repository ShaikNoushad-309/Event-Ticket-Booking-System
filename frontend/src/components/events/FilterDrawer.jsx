import Drawer from "../common/Drawer";
import CloseButton from "../common/CloseButton";
import FilterPanel from "./FilterPanel";

/** Phone / tablet: same FilterPanel inside a left drawer. */
export default function FilterDrawer({ open, onClose, onApply, ...props }) {
  return (
    <Drawer open={open} onClose={onClose} side="left" label="Filters" width="w-[340px]">
      <div className="flex h-16 flex-none items-center justify-between border-b border-line-soft pl-5 pr-3">
        <h2 className="text-lg font-semibold">Filters</h2>
        <CloseButton onClick={onClose} label="Close filters" />
      </div>
      <div className="flex-1 overflow-y-auto px-5">
        <FilterPanel
          {...props}
          onApply={(values) => {
            onApply?.(values);
            onClose();
          }}
        />
      </div>
    </Drawer>
  );
}
