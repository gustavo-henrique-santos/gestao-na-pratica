import Link from "next/link";
import { itensMenu } from "@/lib/navegacao";
import { projeto } from "@/lib/projeto";

export function Rodape() {
  return (
    <footer className="nao-imprimir mt-16 border-t border-borda">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="font-serif text-lg font-semibold text-primaria">
            Gestão na Prática
          </p>
          <p className="mt-1 text-sm font-semibold tracking-wide text-ambar-texto">
            Aprenda. Aplique. Organize.
          </p>
          <p className="mt-3 text-sm text-texto-secundario">
            Projeto de extensão universitária do curso de {projeto.curso} da{" "}
            {projeto.instituicao}. Conteúdo e ferramentas gratuitos para
            microempreendedores.
          </p>
          <p className="mt-2 text-sm text-texto-secundario">
            Desenvolvido por {projeto.autoria} · {projeto.periodo}
          </p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="flex flex-col gap-1 text-sm">
            {itensMenu.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-texto-secundario hover:text-primaria"
                >
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
