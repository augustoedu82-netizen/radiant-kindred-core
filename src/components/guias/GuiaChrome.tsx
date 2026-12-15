import { useEffect, useState, type ReactNode } from "react";
import { GUIAS, wa } from "@/lib/guias/data";

export const GUIA_FONTS =
  "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&display=swap";

export function WaIcon() {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.3-1.4A9.9 9.9 0 1 0 12.04 2Zm5.8 14c-.25.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.45-.15-1-.33-1.7-.64-3-1.3-4.9-4.3-5.1-4.5-.15-.2-1.2-1.6-1.2-3s.75-2.1 1-2.4c.27-.3.58-.37.78-.37h.56c.18 0 .42-.07.66.5.25.6.84 2 .9 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.5l-.45.53c-.15.15-.3.3-.13.6.18.3.78 1.3 1.7 2.1 1.15 1 2.1 1.35 2.4 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.72-.17 1.42Z" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

/** Topo, rodapé e barra fixa do celular, iguais em /guias e em cada guia. */
export function GuiaChrome({
  children,
  waMsg,
  current,
}: {
  children: ReactNode;
  waMsg: string;
  current?: "guias";
}) {
  const href = wa(waMsg);
  const [dock, setDock] = useState(false);
  useEffect(() => {
    const on = () => setDock(window.scrollY > 520);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="guia">
      <header className="nav">
        <div className="wrap">
          <a className="logo" href="/" aria-label="Destrava USA, início">
            DESTRAVA<b>USA</b>
          </a>
          <nav aria-label="Principal">
            <a href="/guias" aria-current={current === "guias" ? "page" : undefined}>
              Guias
            </a>
            <a href="/#preco">Pacotes</a>
            <a className="opt" href="/#clientes">
              Clientes
            </a>
            <a className="opt" href="/entrar">
              Área do cliente
            </a>
          </nav>
          <a className="btn btn-gold" href={href}>
            <WaIcon />
            WhatsApp
          </a>
        </div>
      </header>

      <main>{children}</main>

      <footer>
        <div className="wrap">
          <a className="logo" href="/">
            DESTRAVA<b>USA</b>
          </a>
          <div className="links">
            <a href="mailto:destravausa@gmail.com">destravausa@gmail.com</a>
            <a href="/entrar">Área do cliente</a>
            <a href="/guia-mercury">Guia Mercury</a>
          </div>
          <nav className="guides" aria-label="Guias">
            <b>Guias</b>
            {GUIAS.map((g) => (
              <a key={g.slug} href={`/${g.slug}`}>
                {g.short}
              </a>
            ))}
            <a href="/guias">Todos os guias</a>
          </nav>
          <p>
            A DestravaUSA é uma assessoria privada de suporte administrativo, sem afiliação com
            órgãos governamentais dos EUA. Não somos escritório de advocacia nem de contabilidade e
            não fornecemos aconselhamento jurídico, tributário ou financeiro. A aprovação de contas
            bancárias depende exclusivamente das instituições financeiras.
          </p>
        </div>
      </footer>

      <div className={dock ? "dock show" : "dock"}>
        <span>
          Ficou com dúvida?<small>Fala com o Eduardo</small>
        </span>
        <a className="btn btn-gold" href={href}>
          <WaIcon />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
