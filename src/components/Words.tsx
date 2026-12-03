// Cada palavra vira um <span class="w">; o Effects escurece uma a uma ao rolar.
export default function Words({ text }: { text: string }) {
  return text.split(/(\s+)/).map((t, i) =>
    /^\s+$/.test(t) ? t : <span key={i} className="w">{t}</span>,
  );
}
