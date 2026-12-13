import { useState } from "react";
import QuantityStepper from "../common/QuantityStepper";
import Button from "../common/Button";

const BUTTON_LABEL = { sold: "Sold out", started: "Event started" };

/** Ticket counter + Book. Disabled when sold out or started. */
export default function UserBookingActions({ status, maxTickets = 10, onBook }) {
  const [qty, setQty] = useState(1);
  const disabled = status === "sold" || status === "started";

  return (
    <>
      <QuantityStepper value={qty} onChange={setQty} max={maxTickets} disabled={disabled} />
      <Button className="flex-1" disabled={disabled} onClick={() => onBook?.(qty)}>
        {BUTTON_LABEL[status] ?? "Book"}
      </Button>
    </>
  );
}
