import { BotaoLink } from "@/components/ui/Botao";

/*
 * Página inicial provisória: serve só para conferir o layout base,
 * as fontes e as cores. O conteúdo real será feito na próxima entrega.
 */
export default function Inicio() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold tracking-wide text-ambar-texto">
        Aprenda. Aplique. Organize.
      </p>
      <h1 className="mt-2 max-w-xl text-3xl text-texto sm:text-4xl">
        Saiba quanto cobrar e quanto você realmente lucra
      </h1>
      <p className="mt-4 max-w-xl text-texto-secundario">
        Página inicial em construção. Esta versão mostra apenas o layout base,
        a tipografia e as cores da identidade visual.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <BotaoLink href="/quanto-cobrar">Calcular meu preço</BotaoLink>
        <BotaoLink href="/organizar-dinheiro" variante="secundario">
          Organizar meu dinheiro
        </BotaoLink>
      </div>
    </div>
  );
}
