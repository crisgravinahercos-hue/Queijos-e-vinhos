"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { NUMERO_PRECO } from "../../lib/config";

export default function CadastroPage() {
  const [numeros, setNumeros] = useState([]);
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [observacao, setObservacao] = useState("");
  const [aceite, setAceite] = useState(false);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const raw = sessionStorage.getItem("numerosSelecionados");
    if (!raw) {
      router.replace("/numeros");
      return;
    }
    setNumeros(JSON.parse(raw));
  }, [router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    if (!nome.trim() || !whatsapp.trim()) {
      setErro("Preencha nome completo e WhatsApp.");
      return;
    }
    if (!aceite) {
      setErro("É necessário confirmar ciência do regulamento do sorteio.");
      return;
    }

    setEnviando(true);
    const res = await fetch("/api/reserve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        numeros,
        nome,
        whatsapp,
        email,
        observacao,
      }),
    });
    const data = await res.json();
    setEnviando(false);

    if (!res.ok) {
      setErro(data.error || "Não foi possível reservar os números. Tente novamente.");
      return;
    }

    sessionStorage.setItem("participantId", data.participantId);
    sessionStorage.setItem("paymentId", data.paymentId);
    router.push("/checkout");
  }

  const total = numeros.length * NUMERO_PRECO;

  return (
    <div>
      <h1 className="font-display text-2xl text-pastoral-navy text-center mb-6">
        Seus dados
      </h1>

      <div className="card mb-6">
        <p className="text-sm text-pastoral-navy/70 mb-1">Números escolhidos</p>
        <p className="font-semibold text-pastoral-navy">
          {numeros.map((n) => String(n).padStart(3, "0")).join(" · ")}
        </p>
        <p className="text-sm text-pastoral-navy/70 mt-2">
          Total: <strong>R$ {total.toFixed(2).replace(".", ",")}</strong>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card flex flex-col gap-4">
        <Field label="Nome completo *">
          <input className="input" value={nome} onChange={(e) => setNome(e.target.value)} />
        </Field>
        <Field label="WhatsApp *">
          <input
            className="input"
            placeholder="(21) 90000-0000"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
          />
        </Field>
        <Field label="E-mail (opcional)">
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Observação (opcional)">
          <textarea
            className="input"
            rows={2}
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
          />
        </Field>

        <label className="flex items-start gap-2 text-sm text-pastoral-navy/80">
          <input
            type="checkbox"
            checked={aceite}
            onChange={(e) => setAceite(e.target.checked)}
            className="mt-1"
          />
          Estou ciente do regulamento do sorteio e de que meu número só será
          confirmado após a validação do pagamento pela organização.
        </label>

        {erro && <p className="text-red-600 text-sm">{erro}</p>}

        <button className="btn-primary" disabled={enviando}>
          {enviando ? "Enviando..." : "Ir para pagamento"}
        </button>
      </form>

      <style jsx>{`
        .input {
          border: 1px solid rgba(23, 58, 106, 0.2);
          border-radius: 0.75rem;
          padding: 0.6rem 0.9rem;
          width: 100%;
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1 text-sm text-pastoral-navy/80">
      {label}
      {children}
    </label>
  );
}
