// Link do WhatsApp com mensagem pronta; `proc` entra quando o botão é de um procedimento.
export const wa = (num: string, proc?: string) =>
  `https://wa.me/${num}?text=${encodeURIComponent(
    proc
      ? `Olá, Dra. Natália! Quero agendar uma avaliação sobre: ${proc}.`
      : "Olá, Dra. Natália! Quero agendar uma avaliação.",
  )}`;
