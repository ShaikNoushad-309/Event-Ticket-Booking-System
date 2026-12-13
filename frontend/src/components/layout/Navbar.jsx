import { useState } from "react";
import Logo from "../common/Logo";
import Button from "../common/Button";
import NavItem from "./NavItem";
import UserBadge from "./UserBadge";
import MobileMenu from "./MobileMenu";
import { getNavLinks } from "../../constants/navigation";
import useStore from "../../../store/AppStore.js";

export default function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = getNavLinks(user.role);
  const userData = useStore(state => state.userData);
  console.log("User data in Navbar: ", userData);
  const letter = userData.name ? userData.name.charAt(0).toUpperCase() : "?";
  console.log("User letter in Navbar: ", letter); 

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:h-[72px] md:px-8 lg:px-12">
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {links.map((link) => (
              <NavItem key={link.to} {...link} />
            ))}
          </nav>
        </div>

        {/* tablet / desktop */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="hidden lg:block">
            <UserBadge user={letter} />
          </div>
          <Button variant="outline" size="sm" onClick={onLogout}>
            Log out
          </Button>
        </div>

        {/* phone */}
        <Button
          variant="outline"
          iconOnly
          className="text-lg md:hidden"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </Button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} user={user} links={links} onLogout={onLogout} />
    </header>
  );
}
