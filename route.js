import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../../lib/supabaseClient";
import { CARTELA_INICIO, CARTELA_FIM, RESERVA_MINUTOS } from "../../../lib/config";

export async function GET() {
  const db = supabaseAdmin();

  // Libera automaticamente reservas expiradas (evita números "presos" para sempre)
  const limite = new Date(Date.now() - RESERVA_MINUTOS * 60 * 1000).toISOString();
  await db
    .from("raffle_numbers")
    .update({ status: "disponivel", participant_id: null, reserved_at: null })
    .eq("status", "reservado")
    .lt("reserved_at", limite);

  const { data, error } = await db
    .from("raffle_numbers")
    .select("numero, status")
    .order("numero", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Se a tabela ainda não foi populada (primeira execução), devolve a cartela vazia
  if (!data || data.length === 0) {
    const numbers = [];
    for (let i = CARTELA_INICIO; i <= CARTELA_FIM; i++) {
      numbers.push({ numero: i, status: "disponivel" });
    }
    return NextResponse.json({ numbers, seeded: false });
  }

  return NextResponse.json({ numbers: data, seeded: true });
}
