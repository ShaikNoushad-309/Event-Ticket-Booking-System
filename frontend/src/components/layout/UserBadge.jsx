import Avatar from "../common/Avatar";
import RoleBadge from "../common/RoleBadge";

/** Avatar + name (+ email in the mobile menu, + Admin badge for admins). */
export default function UserBadge({ user, showEmail = false, size = "md" }) {
  const isAdmin = user.role === "admin";
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar name={user.name} isAdmin={isAdmin} size={size} />
      <div className="min-w-0">
        <div className={`flex items-center gap-2 font-semibold ${size === "lg" ? "text-base" : "text-sm"}`}>
          <span className="truncate">{user.name}</span>
          {isAdmin && <RoleBadge />}
        </div>
        {showEmail && <div className="truncate text-[13px] text-muted">{user.email}</div>}
      </div>
    </div>
  );
}
