"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { itensMenu } from "@/lib/navegacao";

function estaAtivo(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Cabecalho() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);

  return (
    <header className="nao-imprimir sticky top-0 z-20 border-b border-borda bg-fundo/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-serif text-lg font-semibold text-primaria"
        >
          Gestão na Prática
        </Link>

        {/* Menu em telas largas */}
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-1">
            {itensMenu.map((item) => {
              const ativo = estaAtivo(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={ativo ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-[0.95rem] transition-colors ${
                      ativo
                        ? "bg-primaria-clara font-medium text-primaria"
                        : "text-texto-secundario hover:text-primaria"
                    }`}
                  >
                    {item.rotulo}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Botão do menu no celular */}
        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-primaria md:hidden"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
        </button>
      </div>

      {aberto && (
        <nav
          id="menu-celular"
          aria-label="Principal"
          className="border-t border-borda bg-fundo md:hidden"
        >
          <ul className="mx-auto max-w-5xl px-2 py-2">
            {itensMenu.map((item) => {
              const ativo = estaAtivo(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={ativo ? "page" : undefined}
                    onClick={() => setAberto(false)}
                    className={`flex min-h-12 items-center rounded-xl px-4 text-base ${
                      ativo
                        ? "bg-primaria-clara font-medium text-primaria"
                        : "text-texto"
                    }`}
                  >
                    {item.rotulo}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
