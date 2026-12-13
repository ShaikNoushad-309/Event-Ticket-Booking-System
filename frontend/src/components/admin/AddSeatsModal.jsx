import { useEffect, useState } from "react";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Input from "../common/Input";
import StatTile from "./StatTile";

/**
 * Page 5 · Add seats popup.
 * Bottom sheet on phones, centred dialog on tablet / desktop.
 */
export default function AddSeatsModal({ open, event, onClose, onSubmit }) {
  const [seats, setSeats] = useState("");

  useEffect(() => {
    if (open) setSeats(""); // reset each time it opens
  }, [open]);

  if (!event) return null;

  const total = event.totalSeats;
  const booked = event.bookedSeats;
  const available = Math.max(0, total - booked);
  const toAdd = Number.parseInt(seats, 10) || 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      icon="💺"
      title="Add seats"
      subtitle={`${event.name} · ${event.dateLabel}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button className="px-6" disabled={toAdd <= 0} onClick={() => onSubmit?.(event.id, toAdd)}>
            Add seats
          </Button>
        </>
      }
    >
      <div className="flex gap-2.5">
        <StatTile label="Total seats" value={total} />
        <StatTile label="Booked" value={booked} />
        <StatTile label="Available" value={available} tone={available === 0 ? "danger" : "default"} />
      </div>

      <Input
        className="mt-5"
        label="Number of seats to add"
        id="add-seats"
        type="number"
        min="1"
        step="1"
        inputMode="numeric"
        placeholder="e.g. 100"
        value={seats}
        onChange={(e) => setSeats(e.target.value)}
        hint="Enter a whole number greater than 0."
        autoFocus
      />

      {toAdd > 0 && (
        <div className="mt-4 animate-fade-in rounded-[10px] bg-primary-soft px-3.5 py-3 text-sm text-primary-hover">
          New total: <b>{total + toAdd} seats</b> ({available + toAdd} available)
        </div>
      )}
    </Modal>
  );
}
