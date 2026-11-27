// Kody rabatowe. Czysty moduł (bez fs) — używa go i kasa w przeglądarce
// (podgląd ceny), i API zamówień (to ono decyduje o cenie ostatecznie).

export type KodRabatowy = {
  kod: string; // wielkimi literami
  procent: number; // rabat na produkty (bez dostawy)
  od: string; // ISO z przesunięciem strefy
  do: string; // ISO z przesunięciem strefy (włącznie)
};

export const KODY: KodRabatowy[] = [
  {
    kod: "BLACKWEEKS",
    procent: 15,
    od: "2026-11-27T00:00:00+01:00",
    do: "2026-11-29T23:59:59+01:00",
  },
];

export type WynikKodu =
  | { ok: true; kod: KodRabatowy }
  | { ok: false; blad: string };

export function sprawdzKod(wpisany: string, teraz = new Date()): WynikKodu {
  const k = wpisany.trim().toUpperCase();
  const kod = KODY.find((x) => x.kod === k);
  if (!kod) return { ok: false, blad: "Nieprawidłowy kod rabatowy." };
  const t = teraz.getTime();
  if (t < Date.parse(kod.od)) return { ok: false, blad: "Ten kod nie jest jeszcze aktywny." };
  if (t > Date.parse(kod.do)) return { ok: false, blad: "Ten kod rabatowy wygasł." };
  return { ok: true, kod };
}

/** Kwota rabatu w PLN, zaokrąglona do grosza. */
export function kwotaRabatu(suma: number, procent: number): number {
  return Math.round(suma * procent) / 100;
}
