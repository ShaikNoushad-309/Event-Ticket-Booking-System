import Drawer from "../common/Drawer";
import Logo from "../common/Logo";
import CloseButton from "../common/CloseButton";
import Button from "../common/Button";
import NavItem from "./NavItem";
import UserBadge from "./UserBadge";

/** Slide-in menu for phones. Same flat list for user and admin. */
export default function MobileMenu({ open, onClose, user, links, onLogout }) {
  return (
    <Drawer open={open} onClose={onClose} side="right" label="Main menu">
      <div className="flex h-16 flex-none items-center justify-between border-b border-line-soft pl-5 pr-3">
        <Logo onClick={onClose} />
        <CloseButton onClick={onClose} label="Close menu" />
      </div>

      <div className="p-5">
        <UserBadge user={user} showEmail size="lg" />
      </div>

      <nav aria-label="Main" className="flex flex-col gap-1 px-3">
        {links.map((link) => (
          <NavItem key={link.to} {...link} variant="menu" onClick={onClose} />
        ))}
      </nav>

      <div className="mt-auto border-t border-line-soft p-5">
        <Button variant="danger" fullWidth onClick={onLogout}>
          <span aria-hidden="true">🚪</span>Log out
        </Button>
      </div>
    </Drawer>
  );
}
