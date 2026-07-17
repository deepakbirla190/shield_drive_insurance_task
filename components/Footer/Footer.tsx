import ShieldMark from "../Icons/ShieldMark";

function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-10 text-white/70">
      <div className="mx-auto max-w-6xl px-6 text-xs">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <ShieldMark className="h-5 w-5" />
            <span className="font-display font-semibold text-white">
              ShieldDrive Insurance
            </span>
          </div>
          <p>
            © {new Date().getFullYear()} ShieldDrive Insurance. A fictional
            brand for demonstration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
