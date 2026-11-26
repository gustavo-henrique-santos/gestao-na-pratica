/** "Passo 2 de 5 · Rendimento" com barra de progresso. */
export function IndicadorPassos({
  atual,
  nomes,
}: {
  atual: number; // começa em 0
  nomes: string[];
}) {
  const total = nomes.length;
  return (
    <div>
      <p className="text-sm text-texto-secundario">
        <span className="font-semibold text-primaria">
          Passo {atual + 1} de {total}
        </span>{" "}
        · {nomes[atual]}
      </p>
      <div
        className="mt-2 flex gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={atual + 1}
        aria-label={`Passo ${atual + 1} de ${total}`}
      >
        {nomes.map((nome, i) => (
          <span
            key={nome}
            className={`h-1.5 flex-1 rounded-full ${i <= atual ? "bg-primaria" : "bg-borda"}`}
          />
        ))}
      </div>
    </div>
  );
}
