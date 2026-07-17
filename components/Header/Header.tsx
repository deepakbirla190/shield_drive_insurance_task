import ShieldMark from "../Icons/ShieldMark";

function Header() {
  return (
    <header className="border-b border-line bg-white sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <ShieldMark className="h-8 w-8" />
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            ShieldDrive
          </span>
        </div>
        <a href="tel:+18005550142" className="text-sm font-medium text-ink">
          (800) 555-0142
        </a>
      </div>
    </header>
  );
}

export default Header;
