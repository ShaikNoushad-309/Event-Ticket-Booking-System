import Button from "../common/Button";

/** Admin card footer: Edit · Add seats · Delete */
export default function AdminEventActions({ onEdit, onAddSeats, onDelete }) {
  return (
    <>
      <Button variant="outline" className="flex-1 px-3" onClick={onEdit}>
        <span aria-hidden="true">✏️</span>Edit
      </Button>
      <Button variant="soft" className="flex-1 px-3" onClick={onAddSeats}>
        <span aria-hidden="true">➕</span>Add seats
      </Button>
      <Button variant="danger" iconOnly aria-label="Delete event" onClick={onDelete}>
        🗑️
      </Button>
    </>
  );
}
