import { ROLES } from "../../constants/events";

/** Two radio cards: User / Admin. Controlled via value + onChange. */
export default function RoleSelector({ value, onChange, name = "role" }) {
  return (
    <fieldset>
      <legend className="mb-1.5 block text-[13px] font-semibold text-ink">Register as</legend>
      <div className="grid grid-cols-2 gap-3">
        {ROLES.map((role) => {
          const checked = value === role.value;
          return (
            <label
              key={role.value}
              className={`flex h-14 cursor-pointer items-center gap-3 rounded-[10px] border px-3.5 transition-colors ${
                checked ? "border-primary bg-primary-soft" : "border-line-strong bg-white hover:bg-page"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={role.value}
                checked={checked}
                onChange={(e) => onChange(e.target.value)}
                className="h-[18px] w-[18px] accent-primary"
              />
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold">{role.label}</span>
                <span className="block text-xs text-muted">{role.hint}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
