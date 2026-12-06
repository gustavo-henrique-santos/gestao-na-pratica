import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardList,
  Gift,
  ShieldCheck,
  Smartphone,
  UserX,
  Wallet,
} from "lucide-react";
import { BotaoLink } from "@/components/ui/Botao";
import { CartaoTema } from "@/components/ui/CartaoTema";

const etapas = [
  {
    icone: BookOpen,
    titulo: "Aprenda",
    texto: "Explicações curtas, em linguagem simples, com exemplos de pequenos negócios.",
  },
  {
    icone: Calculator,
    titulo: "Aplique",
    texto: "Ferramentas que fazem as contas por você, direto no navegador.",
  },
  {
    icone: ClipboardList,
    titulo: "Organize",
    texto: "Checklists e folhas para imprimir e usar na rotina do negócio.",
  },
];

const compromissos = [
  { icone: Gift, texto: "Gratuito" },
  { icone: UserX, texto: "Sem cadastro" },
  { icone: ShieldCheck, texto: "Seus dados ficam no seu aparelho" },
  { icone: Smartphone, texto: "Feito para o celular" },
];

export default function Inicio() {
  return (
    <>
      {/* Apresentação */}
      <section className="mx-auto max-w-5xl px-4 pb-10 pt-10 sm:px-6 sm:pt-16">
        <p className="text-sm font-semibold tracking-wide text-ambar-texto">
          Aprenda. Aplique. Organize.
        </p>
        <h1 className="mt-3 max-w-2xl text-[2rem] text-texto sm:text-5xl">
          Saiba quanto cobrar e quanto você realmente lucra
        </h1>
        <p className="mt-4 max-w-xl text-lg text-texto-secundario">
          Calculadora de preço, guias simples e materiais para organizar o
          dinheiro do seu negócio.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BotaoLink href="/quanto-cobrar/calculadora">
            Calcular meu preço
            <ArrowRight size={20} aria-hidden />
          </BotaoLink>
          <BotaoLink href="/organizar-dinheiro" variante="secundario">
            Organizar meu dinheiro
          </BotaoLink>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-texto-secundario sm:flex sm:flex-wrap sm:gap-x-6">
          {compromissos.map(({ icone: Icone, texto }) => (
            <li key={texto} className="flex items-center gap-2">
              <Icone size={18} aria-hidden className="shrink-0 text-primaria" />
              {texto}
            </li>
          ))}
        </ul>
      </section>

      {/* Temas */}
      <section aria-labelledby="titulo-temas" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h2 id="titulo-temas" className="text-2xl sm:text-3xl">
          Por onde você quer começar?
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <CartaoTema
            href="/quanto-cobrar"
            icone={Calculator}
            titulo="Quanto cobrar?"
            descricao="Descubra quanto custa cada produto e se o seu preço está dando lucro."
            itens={[
              "Calculadora de custo e preço",
              "Guia: como formar o preço de venda",
            ]}
          />
          <CartaoTema
            href="/organizar-dinheiro"
            icone={Wallet}
            titulo="Organizar o dinheiro"
            descricao="Entenda a diferença entre vender e lucrar e separe o dinheiro do negócio do pessoal."
            itens={[
              "Guia: faturamento, custo, despesa e lucro",
              "Guia e checklist: separe o dinheiro do negócio",
              "Folha de caixa para imprimir",
            ]}
          />
        </div>
      </section>

      {/* Como funciona */}
      <section aria-labelledby="titulo-como" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <h2 id="titulo-como" className="text-2xl sm:text-3xl">
          Como a plataforma ajuda
        </h2>
        <p className="mt-2 max-w-xl text-texto-secundario">
          Cada tema reúne três tipos de apoio, para você entender, fazer as
          contas e levar para o dia a dia.
        </p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {etapas.map(({ icone: Icone, titulo, texto }, i) => (
            <li key={titulo} className="rounded-cartao bg-primaria-clara/60 p-5">
              <div className="flex items-center gap-3">
                <Icone size={22} aria-hidden className="text-primaria" />
                <p className="font-serif text-lg font-semibold text-primaria">
                  <span className="sr-only">{i + 1}. </span>
                  {titulo}
                </p>
              </div>
              <p className="mt-2 text-texto-secundario">{texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Sobre */}
      <section aria-labelledby="titulo-sobre" className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="rounded-cartao border border-borda bg-superficie p-6 sm:p-8">
          <h2 id="titulo-sobre" className="text-2xl">
            Um projeto de extensão universitária
          </h2>
          <p className="mt-3 max-w-2xl text-texto-secundario">
            O Gestão na Prática é desenvolvido no curso de Bacharelado em
            Administração da Anhanguera Educacional para levar conhecimento de
            gestão a quem empreende.
            As ferramentas partiram de uma entrevista com uma microempreendedora
            e seguem sendo ajustadas com a participação de quem usa.
          </p>
          <Link
            href="/sobre"
            className="mt-4 inline-flex min-h-11 items-center gap-1 font-semibold text-primaria underline underline-offset-4"
          >
            Conheça o projeto
            <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
