import { useEffect, useState } from "react";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
];

const NavBar = ({ active }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`
        text-white flex justify-between gap-48 items-center sticky top-6 mx-auto
        z-50 w-fit rounded-2xl border border-white/5
        animate-[navIn_0.6s_ease-out]
        transition-all duration-500 ease-out
        ${scrolled ? "top-3 px-6 py-2.5 bg-[#201f1f]/80 backdrop-blur-lg shadow-[0_8px_30px_rgba(0,0,0,0.5)]" : "top-6 px-8 py-4 bg-[#201f1f] shadow-[0_4px_20px_rgba(0,0,0,0.35)]"}
      `}
    >
      <style>{`
        @keyframes navIn {
          0% { opacity: 0; transform: translateY(-16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="flex space-x-8">
        {LINKS.map(({ href, label }) => {
          const isActive = active === href;

          if (isActive) {
            return (
              <a
                key={href}
                href={href}
                className="relative py-1 px-3 -mx-3 rounded-full text-sm tracking-wide text-[#b15cff] bg-[#7c1dff]/35 shadow-[inset_0_0_0_1px_rgba(159,75,255,0.62)] transition-colors duration-300 hover:text-[#d7a8ff] hover:bg-[#9f4bff]/45"
              >
                {label}
              </a>
            );
          }

          return (
            <a
              key={href}
              href={href}
              className="
                relative py-1 text-sm tracking-wide text-white transition-all duration-300
                hover:text-[#d7a8ff] hover:-translate-y-0.5
                after:content-[''] after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0 after:rounded-full after:bg-[#9f4bff]
                after:transition-all after:duration-300 after:ease-out
                hover:after:w-full
              "
            >
              {label}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default NavBar;