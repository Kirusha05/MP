import { Landmark } from "lucide-react";
import Logo from "./Logo";

export function Footer() {
  const columns = [
    {
      title: "Proiect",
      links: [
        "Clădiri incluse",
        "Cum donezi",
        "Rapoarte de progres",
        "Voluntariat",
      ],
    },
    {
      title: "Organizație",
      links: ["Despre noi", "Poveștile clădirilor", "Presă", "Parteneri"],
    },
    {
      title: "Suport",
      links: [
        "Întrebări frecvente",
        "Contact",
        "Politica de rambursare",
        "Stadiul lucrărilor",
      ],
    },
    {
      title: "Legal",
      links: [
        "Termeni și condiții",
        "Politica de confidențialitate",
        "Politica cookie-urilor",
      ],
    },
  ];

  return (
    <footer className="border-t text-zinc-400 px-6">
      <div className="space-y-10 container mx-auto py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Logo horizontal className="h-12" />
            <p className="mt-3 text-sm text-zinc-500 max-w-xs">
              Susținem restaurarea clădirilor istorice din Republica Moldova prin donații
              transparente și implicarea comunității.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} className="col-span-1">
              <h4 className="text-sm font-medium text-white mb-3">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li
                    key={link}
                    className="text-sm text-zinc-500 hover:text-black transition-colors"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600">
          <p>
            © {new Date().getFullYear()} Muralis SRL. Toate drepturile
            rezervate.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Termeni
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Confidențialitate
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors">
              Cookie-uri
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
