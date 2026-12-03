import Effects from "@/components/Effects";
import Words from "@/components/Words";
import { wa } from "@/lib/wa";

const MARQ = ["Harmonização glútea", "✦", "Bioestimuladores", "✦", "Preenchimento", "✦", "Enzimas", "✦", "Microvasos", "✦", "Tratamento capilar", "✦"];

export default function Home() {
  return (
    <>
<header className="nav" id="top">
  <a className="logo" href="#top">Natália <em>Gregório</em></a>
  <nav>
    <a href="#procedimentos">Procedimentos</a>
    <a href="#resultados">Resultados</a>
    <a href="#espaco">O espaço</a>
    <a href="#doutora">A doutora</a>
    <a href="#duvidas">Dúvidas</a>
  </nav>
  <a className="btn btn-dark" href={wa("5589981138283")} target="_blank" rel="noopener">Agendar avaliação <i>↗</i></a>
</header>

<section className="hero">
  <p className="hero-kicker">Harmonização glútea e bioestimuladores de colágeno<br />em Bom Jesus e Teresina, Piauí.</p>
  <h1 className="wordmark" aria-label="Natália Gregório">Natália</h1>
  <img className="hero-img" src="/img/hero-cut.png" alt="Dra. Natália Gregório" width="1000" height="1333" fetchPriority="high" />
  <div className="hero-bottom">
    <div className="hero-copy">
      <p>Avaliação individual, plano personalizado e acompanhamento de perto, do primeiro atendimento ao retorno.</p>
      <div className="row">
        <a className="btn btn-dark" href={wa("5589981138283")} target="_blank" rel="noopener">Agendar avaliação <i>↗</i></a>
        <a className="link" href="#procedimentos">Ver procedimentos</a>
      </div>
    </div>
    <a className="hero-card" href="#procedimentos">
      <img src="/img/atend-3.jpg" alt="" loading="lazy" />
      <span><small>Mais procurado</small><b>Harmonização glútea</b><small>Consulte na avaliação</small></span>
      <i>→</i>
    </a>
  </div>
</section>

<section className="story reveal">
  <h2 className="lead"><Words text="Cada corpo tem uma história. A avaliação vem antes de qualquer procedimento, para o plano caber em você e não o contrário." /></h2>
  <ul className="trio stag">
    <li><b>Avaliação individual</b><span>Conversa e análise do seu objetivo antes de indicar qualquer coisa.</span></li>
    <li><b>Plano por escrito</b><span>Você sabe o que será feito, em quantas etapas e por quê.</span></li>
    <li><b>Retorno incluído</b><span>Acompanhamento para ajustar o plano com segurança.</span></li>
  </ul>
</section>

<div className="marq" aria-hidden="true"><div>{[...MARQ, ...MARQ].map((w, i) => (<span key={i}>{w}</span>))}</div></div>

<section className="care reveal">
  <header className="sec-head"><h2>Cuidado que <em>aparece.</em></h2><p>O que muda quando o tratamento é pensado para o seu corpo, com técnica e paciência.</p></header>
  <div className="bento stag">
    <figure className="b b1"><img src="/img/atend-4.jpg" alt="Atendimento da Dra. Natália" loading="lazy" /><figcaption>Atendimento</figcaption></figure>
    <figure className="b b2"><img src="/img/atend-1.jpg" alt="Preparação do procedimento" loading="lazy" /><span className="big">firmeza</span><p>Bioestimuladores de colágeno para devolver sustentação à pele de forma progressiva.</p></figure>
    <div className="b b3 stat"><strong data-count="2">2</strong><small>cidades de atendimento</small><p>Bom Jesus-PI e Teresina-PI, com agenda em cada unidade.</p></div>
    <figure className="b b4"><img src="/img/atend-3.jpg" alt="Equipe em atendimento" loading="lazy" /><span className="big">técnica</span></figure>
    <figure className="b b5"><img src="/img/atend-5.jpg" alt="Marcação do procedimento" loading="lazy" /><span className="big">medida</span></figure>
  </div>
</section>

<section className="procs reveal" id="procedimentos">
  <header className="sec-head"><h2>Por onde você<br />quer <em>começar?</em></h2><p>Seis frentes de tratamento. Descreva o que você busca no WhatsApp e a avaliação indica o caminho.</p></header>
  <div className="procs-grid">
    <div className="tiles stag">
      <figure><img src="/img/res-3.jpg" alt="" loading="lazy" /><b>glúteo</b><small>Harmonização e preenchimento</small></figure>
      <figure><img src="/img/atend-2.jpg" alt="" loading="lazy" /><b>colágeno</b><small>Bioestimuladores</small></figure>
      <figure><img src="/img/retrato-3.jpg" alt="" loading="lazy" /><b>cuidado</b><small>Enzimas, microvasos e capilar</small></figure>
    </div>
    <ul className="menu">
      <li><span>Harmonização glútea</span><a href={wa("5589981138283", "Harmonização glútea")} target="_blank" rel="noopener">Agendar</a></li>
      <li><span>Bioestimuladores de colágeno</span><a href={wa("5589981138283", "Bioestimuladores de colágeno")} target="_blank" rel="noopener">Agendar</a></li>
      <li><span>Preenchimento glúteo</span><a href={wa("5589981138283", "Preenchimento glúteo")} target="_blank" rel="noopener">Agendar</a></li>
      <li><span>Enzimas</span><a href={wa("5589981138283", "Enzimas")} target="_blank" rel="noopener">Agendar</a></li>
      <li><span>Secagem de microvasos</span><a href={wa("5589981138283", "Secagem de microvasos")} target="_blank" rel="noopener">Agendar</a></li>
      <li><span>Tratamento capilar</span><a href={wa("5589981138283", "Tratamento capilar")} target="_blank" rel="noopener">Agendar</a></li>
    </ul>
  </div>
</section>

<section className="videos reveal">
  <header className="sec-head"><h2>Veja como <em>acontece.</em></h2><p>Bastidores reais dos atendimentos, direto da rotina da Dra. Natália.</p></header>
  <div className="vgrid stag">
    <video src="/vid/preenchimento.mp4" muted loop playsInline preload="metadata" aria-label="Materiais do preenchimento glúteo" />
    <video src="/vid/procedimento.mp4" muted loop playsInline preload="metadata" aria-label="Procedimento em atendimento" />
    <video src="/vid/antes-depois.mp4" poster="/img/poster-antes-depois.jpg" muted loop playsInline preload="metadata" aria-label="Antes e depois de harmonização glútea" />
  </div>
</section>

<section className="results reveal" id="resultados">
  <header className="sec-head"><h2>Resultados <em>reais.</em></h2><p>Imagens de atendimentos da Dra. Natália, publicadas com autorização das pacientes. Cada resultado é individual.</p></header>
  <div className="rgrid stag">
    <img src="/img/res-1.jpg" alt="Antes e depois de harmonização glútea" loading="lazy" />
    <img src="/img/res-2.jpg" alt="Antes e depois de harmonização glútea" loading="lazy" />
    <img src="/img/res-3.jpg" alt="Resultado de harmonização glútea" loading="lazy" />
    <img src="/img/res-4.jpg" alt="Resultado de harmonização glútea" loading="lazy" />
    <img src="/img/res-5.jpg" alt="Resultado de harmonização glútea" loading="lazy" />
    <img src="/img/res-6.jpg" alt="Resultado de harmonização glútea" loading="lazy" />
  </div>
</section>

<section className="place reveal" id="espaco">
  <header className="sec-head"><h2>Um lugar para <em>confiar.</em></h2><p>Atendimento em ambiente preparado, com cuidado em cada etapa, em Bom Jesus-PI e em Teresina-PI.</p></header>
  <div className="pgrid stag">
    <img src="/img/clinica-1.jpg" alt="Recepção da clínica em Teresina" loading="lazy" />
    <img src="/img/clinica-2.jpg" alt="Dra. Natália na clínica" loading="lazy" />
    <img src="/img/clinica-3.jpg" alt="Dra. Natália em evento" loading="lazy" />
  </div>
</section>

<section className="who reveal" id="doutora">
  <header className="sec-head"><h2>Quem cuida <b>de você.</b></h2><p>Atendimento direto com a Dra. Natália, do primeiro contato ao retorno.</p></header>
  <div className="who-grid">
    <img src="/img/retrato-2.jpg" alt="Dra. Natália Gregório" loading="lazy" />
    <div>
      <h3>Dra. Natália <em>Gregório</em></h3>
      <small>Harmonização glútea · Habilitada no Método SS Power</small>
      <p>Natália atende em Bom Jesus e Teresina, no Piauí, com foco em harmonização glútea, bioestimuladores de colágeno, enzimas, secagem de microvasos e tratamento capilar.</p>
      <p>Cada plano nasce de uma avaliação individual. Você entende o que será feito, por quê, e decide no seu tempo.</p>
      <a className="link" href="https://www.instagram.com/natalia_gregorio1" target="_blank" rel="noopener">@natalia_gregorio1 no Instagram ↗</a>
    </div>
  </div>
</section>

<section className="faq reveal" id="duvidas">
  <div>
    <h2>Antes de <em>marcar.</em></h2>
    <p>As perguntas que mais chegam. Se faltar alguma, pergunte direto pelo WhatsApp.</p>
    <a className="link" href={wa("5589981138283")} target="_blank" rel="noopener">Perguntar pelo WhatsApp</a>
  </div>
  <div className="acc">
    <details open><summary>Como funciona o primeiro atendimento?</summary><p>Você conversa com a Dra. Natália, conta o que deseja melhorar e passa por uma avaliação. Só depois disso é indicado o plano, sem compromisso de fechar na hora.</p></details>
    <details><summary>Em quanto tempo o resultado aparece?</summary><p>Depende do procedimento e do seu organismo. Isso é explicado na avaliação, junto com o número de sessões previsto.</p></details>
    <details><summary>Os procedimentos doem?</summary><p>O desconforto varia de pessoa para pessoa e de procedimento para procedimento. Na avaliação você sabe o que esperar e como ele é controlado.</p></details>
    <details><summary>Onde é o atendimento?</summary><p>Em Bom Jesus-PI (Rua Arsênio Santos, 42, 2º andar, Miramar) e em Teresina-PI (Manhattan, Torre 01, 10º andar, sala 1013).</p></details>
    <details><summary>Como agendo?</summary><p>Pelo WhatsApp. Escolha a unidade, e a equipe confirma o melhor horário para você.</p></details>
  </div>
</section>

<footer className="end">
  <div className="cta-card">
    <div className="cta-left">
      <h2>Seu corpo, com <em>harmonia.</em></h2>
      <p>Marque a avaliação e converse com a Dra. Natália. Escolha a unidade mais perto de você.</p>
      <div className="row">
        <a className="btn btn-dark" href={wa("5589981138283")} target="_blank" rel="noopener">WhatsApp Bom Jesus <i>↗</i></a>
        <a className="btn btn-ghost" href={wa("5586995449700")} target="_blank" rel="noopener">WhatsApp Teresina <i>↗</i></a>
      </div>
    </div>
    <dl>
      <dt>Bom Jesus-PI</dt><dd>Rua Arsênio Santos, 42, 2º andar<br />Miramar</dd>
      <dt>Teresina-PI</dt><dd>Manhattan, Torre 01, 10º andar<br />Sala 1013</dd>
      <dt>Contato</dt><dd>(89) 98113-8283<br />(86) 99544-9700</dd>
    </dl>
  </div>
  <div className="foot-bar">
    <b className="logo">Natália <em>Gregório</em></b>
    <nav><a href="#procedimentos">Procedimentos</a><a href="#resultados">Resultados</a><a href="#doutora">A doutora</a><a href="#duvidas">Dúvidas</a><a href="https://www.instagram.com/natalia_gregorio1" target="_blank" rel="noopener">Instagram</a></nav>
    <small>© 2026 Dra. Natália Gregório. Resultados variam de pessoa para pessoa. Procedimentos realizados mediante avaliação individual.</small>
    <small style={{ opacity: 0.6 }}>Desenvolvido por <b>MarcosLab</b></small>
  </div>
</footer>
      <Effects />
    </>
  );
}
