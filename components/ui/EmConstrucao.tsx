import { Construction } from "lucide-react";
import { BotaoLink } from "@/components/ui/Botao";

/** Página provisória para seções que ainda serão feitas (evita links quebrados). */
export function EmConstrucao({ titulo, descricao }: { titulo: string; descricao: string }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ambar-claro text-ambar-texto">
        <Construction size={28} aria-hidden />
      </span>
      <h1 className="mt-5 text-3xl">{titulo}</h1>
      <p className="mt-3 text-texto-secundario">{descricao}</p>
      <p className="mt-1 text-sm text-texto-discreto">Esta seção está em construção.</p>
      <BotaoLink href="/" variante="secundario" className="mt-8">
        Voltar ao início
      </BotaoLink>
    </div>
  );
}
