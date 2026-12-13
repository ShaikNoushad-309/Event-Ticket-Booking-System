import Input from "../common/Input";
import Select from "../common/Select";
import Textarea from "../common/Textarea";
import Button from "../common/Button";
import { CATEGORIES } from "../../constants/events";

/**
 * Create / edit event form (UI only).
 * `initialValues` pre-fills the fields in edit mode.
 * Fields use `name` so you can read them with FormData or swap to react-hook-form.
 */
export default function EventForm({ initialValues = {}, submitLabel = "Create event", onSubmit, onCancel }) {
  const v = initialValues;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(Object.fromEntries(new FormData(e.currentTarget)));
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" noValidate>
      <Input label="Event name" id="ev-name" name="name" defaultValue={v.name} placeholder="e.g. Jazz by the Lake" className="md:col-span-2" required />
      <Input label="Venue" id="ev-venue" name="venue" defaultValue={v.venue} placeholder="Venue name, city" required />

      <Select label="Category" id="ev-category" name="category" defaultValue={v.category} options={CATEGORIES} required />
      <Input label="Starts" id="ev-start" name="startsAt" type="datetime-local" defaultValue={v.startsAt} required />
      <Input label="Ends" id="ev-end" name="endsAt" type="datetime-local" defaultValue={v.endsAt} required />

      <Input label="Total seats" id="ev-seats" name="totalSeats" type="number" min="1" step="1" defaultValue={v.totalSeats} placeholder="e.g. 300" required />
      <Input label="Min ticket price (₹)" id="ev-min" name="minPrice" type="number" min="0" step="1" defaultValue={v.minPrice} placeholder="499" required />
      <Input label="Max ticket price (₹)" id="ev-max" name="maxPrice" type="number" min="0" step="1" defaultValue={v.maxPrice} placeholder="1999" required />

      <Textarea
        label="Description"
        id="ev-desc"
        name="description"
        defaultValue={v.description}
        placeholder="What should people know about this event?"
        className="md:col-span-2 lg:col-span-3"
      />

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end md:col-span-2 lg:col-span-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="px-7">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
