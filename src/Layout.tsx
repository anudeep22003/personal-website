import { Link, Outlet, useLocation } from "react-router";

const navLinks = [
  { label: "writings", title: "Writings", href: "/writings" },
  { label: "resume", title: "Resume", href: "/resume" },
];

const footerLinks = [
  {
    label: "Twitter",
    handle: "@anudeepy_",
    href: "https://twitter.com/anudeepy_",
  },
  {
    label: "GitHub",
    handle: "@anudeep22003",
    href: "https://github.com/anudeep22003",
  },
  {
    label: "LinkedIn",
    handle: "anudeepyegireddi",
    href: "https://www.linkedin.com/in/anudeepyegireddi/",
  },
];

const RootLayout = () => {
  const location = useLocation();

  const activeNav = navLinks.find(
    (link) =>
      location.pathname === link.href ||
      location.pathname.startsWith(`${link.href}/`)
  );

  return (
    <div className="flex flex-col min-h-screen bg-white text-black font-sans antialiased">
      <header className="w-full max-w-2xl mx-auto px-6 pt-12 pb-8 flex items-baseline justify-between gap-4">
        <div className="text-2xl tracking-tight text-black">
          <Link
            to="/"
            className="font-bold hover:text-neutral-700 transition-colors"
          >
            Anudeep Yegireddi
          </Link>
          {activeNav && (
            <>
              <span className="text-neutral-300 font-light mx-2">—</span>
              <Link
                to={activeNav.href}
                className="font-light text-black hover:text-neutral-600 transition-colors"
              >
                {activeNav.title}
              </Link>
            </>
          )}
        </div>

        <nav className="flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = activeNav?.href === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`text-base lowercase transition-colors ${
                  isActive
                    ? "text-black"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 w-full">
        <Outlet />
      </main>

      <footer className="w-full max-w-2xl mx-auto px-6 mt-20 pb-16 text-lg flex flex-col space-y-1">
        {footerLinks.map((link) => (
          <div key={link.label} className="flex items-center space-x-4">
            <span className="text-neutral-500 whitespace-nowrap">
              {link.label}
            </span>
            <hr className="w-full mt-0.5 border-neutral-300 border-dotted" />
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-[3px] decoration-neutral-400 hover:decoration-black transition-colors whitespace-nowrap"
            >
              {link.handle}
            </a>
          </div>
        ))}
      </footer>
    </div>
  );
};

export default RootLayout;
