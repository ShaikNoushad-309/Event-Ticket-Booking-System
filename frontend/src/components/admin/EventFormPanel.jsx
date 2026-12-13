import EventForm from "./EventForm";

/**
 * Collapsible card that holds the create / edit form.
 * mode: "create" | "edit". When editing, pass the event as `editingEvent`.
 */
export default function EventFormPanel({ open, onToggle, mode = "create", editingEvent, onSubmit, onCancel }) {
  const isEdit = mode === "edit";

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="event-form-region"
        className="flex h-[60px] w-full cursor-pointer items-center gap-3.5 bg-white px-4 text-left transition-colors hover:bg-subtle md:h-[68px] md:px-6"
      >
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-primary-soft" aria-hidden="true">
          {isEdit ? "✏️" : "➕"}
        </span>
        <span className="flex-1 truncate font-display text-base font-semibold md:text-lg">
          {isEdit ? `Edit event · ${editingEvent?.name ?? ""}` : "Add new event"}
        </span>
        <span className="flex items-center gap-1.5 text-sm font-semibold text-primary">
          <span className="hidden sm:inline">{open ? "Collapse" : "Expand"}</span>
          <span className={`inline-block transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true">
            ▼
          </span>
        </span>
      </button>

      {/* grid-rows trick → smooth height animation */}
      <div
        id="event-form-region"
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="border-t border-line-soft p-4 md:p-6">
            <EventForm
              key={editingEvent?.id ?? "new"}
              initialValues={isEdit ? editingEvent : {}}
              submitLabel={isEdit ? "Save changes" : "Create event"}
              onSubmit={onSubmit}
              onCancel={onCancel}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
