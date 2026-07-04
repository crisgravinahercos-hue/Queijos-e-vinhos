"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { NUMERO_PRECO } from "../lib/config";

// status possíveis vindos da API: 'disponivel' | 'reservado' | 'pago'
const STATUS_STYLE = {
  disponivel: "bg-pastoral-bg text-pastoral-navy border border-pastoral-blue/30",
  reservado: "bg-pastoral-gold/70 text-pastoral-navy border border-pastoral-gold",
  pago: "bg-pastoral-navy text-white border border-pastoral-navy cursor-not-allowed",
  selecionado: "bg-pastoral-blue text-white border-2 border-pastoral-blueDark",
};

export default function NumberGrid() {
  const [numbers, setNumbers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/numbers")
      .then((r) => r.json())
      .then((data) => {
        setNumbers(data.numbers || []);
        setLoading(false);
      });
  }, []);

  const total = useMemo(() => selected.length * NUMERO_PRECO, [selected]);

  function toggle(n) {
    if (n.status === "pago" || n.status === "reservado") return;
    setSelected((prev) =>
      prev.includes(n.numero)
        ? prev.filter((x) => x !== n.numero)
        : [...prev, n.numero]
    );
  }

  function continuar() {
    if (selected.length === 0) return;
    sessionStorage.setItem("numerosSelecionados", JSON.stringify(selected));
    router.push("/cadastro");
  }

  if (loading) {
    return <p className="text-center text-pastoral-navy/60">Carregando cartela...</p>;
  }

  return (
    <div className="pb-28">
      <h1 className="font-display text-2xl text-pastoral-navy text-center mb-2">
        Escolha seu número
      </h1>
      <p className="text-center text-sm text-pastoral-navy/70 mb-4">
        R$ 5,00 por número · toque para selecionar
      </p>

      <div className="flex justify-center gap-4 text-xs mb-4 flex-wrap">
        <Legend color="bg-pastoral-bg border border-pastoral-blue/30" label="Disponível" />
        <Legend color="bg-pastoral-gold/70 border border-pastoral-gold" label="Reservado" />
        <Legend color="bg-pastoral-navy" label="Pago" />
        <Legend color="bg-pastoral-blue" label="Selecionado" />
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-8 gap-2">
        {numbers.map((n) => {
          const isSelected = selected.includes(n.numero);
          const style = isSelected ? STATUS_STYLE.selecionado : STATUS_STYLE[n.status];
          const disabled = n.status === "pago" || n.status === "reservado";
          return (
            <button
              key={n.numero}
              onClick={() => toggle(n)}
              disabled={disabled}
              className={`rounded-lg py-2 text-sm font-semibold transition ${style}`}
            >
              {String(n.numero).padStart(3, "0")}
            </button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-pastoral-blue/20 p-4 shadow-lg">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-sm text-pastoral-navy/70">
                {selected.length} número(s) selecionado(s)
              </p>
              <p className="font-display text-xl text-pastoral-navy">
                Total: R$ {total.toFixed(2).replace(".", ",")}
              </p>
            </div>
            <button onClick={continuar} className="btn-gold">
              Continuar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-1">
      <span className={`w-3 h-3 rounded ${color}`} />
      {label}
    </div>
  );
}
