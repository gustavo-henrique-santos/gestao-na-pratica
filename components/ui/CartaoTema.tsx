import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

type Props = {
  href: string;
  titulo: string;
  descricao: string;
  icone: LucideIcon;
  /** O que a pessoa encontra dentro do tema (opcional). */
  itens?: string[];
};

/** Cartão grande de entrada para um tema. O cartão inteiro é clicável. */
export function CartaoTema({ href, titulo, descricao, icone: Icone, itens }: Props) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-cartao border border-borda bg-superficie p-5 transition-colors hover:border-primaria sm:p-6"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primaria-clara text-primaria">
          <Icone size={24} aria-hidden />
        </span>
        <h3 className="flex-1 text-xl text-texto">{titulo}</h3>
        <ChevronRight
          size={22}
          aria-hidden
          className="shrink-0 text-texto-discreto transition-transform group-hover:translate-x-0.5 group-hover:text-primaria"
        />
      </div>
      <p className="mt-3 text-texto-secundario">{descricao}</p>
      {itens && itens.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-borda pt-4 text-[0.95rem] text-texto-secundario">
          {itens.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ambar" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
