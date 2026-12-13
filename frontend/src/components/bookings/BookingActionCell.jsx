import Button from "../common/Button";

export default function BookingActionCell({ booking, onCancel, fullWidth = false }) {
  if (!booking.cancellable) {
    return <span className="text-[13px] text-muted">Not cancellable</span>;
  }
  return (
    <Button variant="danger" size="sm" fullWidth={fullWidth} onClick={() => onCancel?.(booking.id)}>
      Cancel
    </Button>
  );
}
