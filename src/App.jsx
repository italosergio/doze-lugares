import { useEffect, useState } from 'react'
import { tempos, fotos, perguntas } from './data/menu.js'

const WA = '5598970012213'
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`
const WaIcon = () => (
  <svg viewBox="0 0 32 32" width="26" height="26" fill="#fff" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4 29l7.6-2c1.3.7 2.8 1.1 4.4 1.1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.3-2.8-1.3-4.4 0-4.6 3.8-8.3 8.4-8.3s8.4 3.7 8.4 8.3-3.8 8.2-8.5 8.2zm4.6-6.2c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-2.3-1.1-3.8-2.6-4.8-4.3-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.4.3-.6 0-.2 0-.4-.1-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 4 .9 1.9 2.4 3.7 4.5 5 1.7 1.1 2.4 1.2 3.2 1 1-.2 1.5-.9 1.7-1.4.2-.5.2-.9.1-1 0-.1-.2-.2-.4-.3z"/></svg>
)

export default function App() {
  const [menu, setMenu] = useState('7 tempos')
  const [lugares, setLugares] = useState(2)
  const [aberta, setAberta] = useState(-1)
  const [foto, setFoto] = useState(null)
  const [erro, setErro] = useState('')
  const [form, setForm] = useState({ nome: '', data: '', servico: 'Primeiro serviço — 19h', obs: '' })

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setFoto(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const enviar = (e) => {
    e.preventDefault()
    if (!form.nome.trim() || !form.data) { setErro('Preencha seu nome e a data para reservarmos seus lugares.'); return }
    setErro('')
    const dataFmt = new Date(form.data + 'T12:00:00').toLocaleDateString('pt-BR')
    const msg = `Olá, Doze Lugares! Quero reservar ${lugares} ${lugares === 1 ? 'lugar' : 'lugares'} no balcão.\nNome: ${form.nome}\nData: ${dataFmt}\nServiço: ${form.servico}\nMenu: ${menu}${form.obs ? `\nRestrições/observações: ${form.obs}` : ''}\nPodem confirmar disponibilidade e valor?`
    window.open(wa(msg), '_blank')
  }

  return (
    <div className="pagina">
      <span className="margem margem-esq" aria-hidden="true">doze lugares — barreirinhas, lençóis maranhenses</span>
      <span className="margem margem-dir" aria-hidden="true">dois serviços por noite — 19h e 21h30</span>

      <header className="topo">
        <a className="marca" href="#inicio">DOZE&nbsp;LUGARES</a>
        <nav>
          <a href="#casa">a casa</a><a href="#menu">o menu</a><a href="#reservar">reservar</a>
        </nav>
      </header>

      <main className="coluna" id="inicio">
        <section className="abertura">
          <p className="doze" aria-hidden="true">12</p>
          <h1>Doze lugares.<br />Um balcão.<br /><em>Nenhuma pressa.</em></h1>
          <p className="conceito">Um restaurante de balcão em Barreirinhas onde doze pessoas comem o mesmo menu, no mesmo ritmo, vendo cada prato nascer à sua frente.</p>
          <a className="botao" href="#reservar">Reservar um lugar</a>
          <figure className="foto-pequena">
            <img src="/images/balcao.webp" alt="Balcão único com doze banquetas de madeira diante da cozinha aberta" />
            <figcaption>o balcão, antes do primeiro serviço</figcaption>
          </figure>
        </section>

        <section id="casa" className="bloco">
          <p className="rotulo">a casa</p>
          <h2>Sem mesas.<br />Sem cardápio.<br /><em>Sem pressa.</em></h2>
          <p>Não há salão: há um balcão de madeira, doze banquetas e a cozinha do outro lado. Você senta, o menu começa para todos ao mesmo tempo e cada tempo é finalizado na sua frente.</p>
          <p>São dois serviços por noite — às 19h e às 21h30. Chegar no horário faz parte da experiência: o primeiro tempo espera todo mundo sentado.</p>
          <div className="numeros">
            <div><strong>12</strong><span>lugares por serviço</span></div>
            <div><strong>2</strong><span>serviços por noite</span></div>
            <div><strong>7</strong><span>tempos no menu completo</span></div>
          </div>
        </section>

        <section id="menu" className="bloco">
          <p className="rotulo">o menu</p>
          <h2>Sete tempos,<br /><em>um de cada vez.</em></h2>
          <p>O menu muda com o mercado do dia; a estrutura, não. Valor sob consulta, confirmado na reserva.</p>
          <div className="escolha" role="group" aria-label="Escolha o tamanho do menu">
            {['5 tempos', '7 tempos'].map((m) => (
              <button key={m} type="button" className={menu === m ? 'ativo' : ''} onClick={() => setMenu(m)} aria-pressed={menu === m}>{m}</button>
            ))}
          </div>
          <ol className="tempos">
            {tempos.map((t, i) => (
              <li key={t.n} className={menu === '5 tempos' && (i === 2 || i === 5) ? 'fora' : ''}>
                <span className="tempo-n">{t.n}</span>
                <div><h3>{t.nome}</h3><p>{t.desc}</p></div>
              </li>
            ))}
          </ol>
          <p className="nota">{menu === '5 tempos' ? 'No menu de 5 tempos, horta e pausa descansam.' : 'O menu completo, do caldo de boas-vindas ao doce.'} Harmonização opcional, também sob consulta.</p>
        </section>

        <section className="bloco">
          <p className="rotulo">galeria</p>
          <div className="galeria">
            {fotos.map((f, i) => (
              <button key={f.src} type="button" onClick={() => setFoto(i)} aria-label={`Ampliar foto: ${f.legenda}`}>
                <img src={f.src} alt={f.alt} loading="lazy" />
                <span>{f.legenda}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="bloco">
          <p className="rotulo">como reservar</p>
          <h2>Três gestos,<br /><em>e o lugar é seu.</em></h2>
          <ol className="passos">
            <li><span>1</span><p>Escolha a data, o serviço e quantos lugares — de 1 a 12, o balcão inteiro se quiser.</p></li>
            <li><span>2</span><p>Envie pelo formulário abaixo; ele abre o WhatsApp com tudo preenchido.</p></li>
            <li><span>3</span><p>Confirmamos disponibilidade e valor na conversa. Sem pagamento antecipado para grupos pequenos.</p></li>
          </ol>
        </section>

        <section className="bloco">
          <p className="rotulo">perguntas</p>
          {perguntas.map((p, i) => (
            <div className="pergunta" key={p.q}>
              <button type="button" onClick={() => setAberta(aberta === i ? -1 : i)} aria-expanded={aberta === i}>
                {p.q}<span aria-hidden="true">{aberta === i ? '−' : '+'}</span>
              </button>
              {aberta === i && <p>{p.a}</p>}
            </div>
          ))}
        </section>

        <section id="reservar" className="bloco reserva">
          <p className="rotulo">reservar</p>
          <h2>Seu lugar<br /><em>no balcão.</em></h2>
          <form onSubmit={enviar} noValidate>
            <label>Quantos lugares?
              <span className="lugares">
                {Array.from({ length: 12 }, (_, i) => (
                  <button key={i} type="button" className={i < lugares ? 'cheio' : ''} onClick={() => setLugares(i + 1)} aria-label={`${i + 1} ${i === 0 ? 'lugar' : 'lugares'}`} aria-pressed={lugares === i + 1} />
                ))}
                <em>{lugares} {lugares === 1 ? 'lugar' : 'lugares'}</em>
              </span>
            </label>
            <label>Seu nome
              <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Como chamamos você no balcão?" autoComplete="name" />
            </label>
            <label>Data
              <input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
            </label>
            <label>Serviço
              <select value={form.servico} onChange={(e) => setForm({ ...form, servico: e.target.value })}>
                <option>Primeiro serviço — 19h</option>
                <option>Segundo serviço — 21h30</option>
              </select>
            </label>
            <p className="resumo">Menu escolhido: <strong>{menu}</strong> · valor sob consulta</p>
            <label>Restrições ou observações <span className="opcional">(opcional)</span>
              <textarea rows="3" value={form.obs} onChange={(e) => setForm({ ...form, obs: e.target.value })} placeholder="Alergias, aniversário, janela... quer dizer, ponta do balcão?" />
            </label>
            {erro && <p className="erro" role="alert">{erro}</p>}
            <button className="botao enviar" type="submit">Pedir reserva no WhatsApp</button>
            <p className="nota">Ou fale direto: <a href={wa('Olá, Doze Lugares! Quero saber sobre reservas no balcão.')} target="_blank" rel="noreferrer">(98) 97001-2213</a></p>
          </form>
        </section>

        <footer>
          <p className="marca-rodape">DOZE LUGARES</p>
          <p>Centro de Barreirinhas · Lençóis Maranhenses<br />Dois serviços por noite — 19h e 21h30<br />WhatsApp (98) 97001-2213</p>
          <p className="credito">Conceito fictício criado para portfólio.</p>
        </footer>
      </main>

      {foto !== null && (
        <div className="lightbox" role="dialog" aria-label={fotos[foto].legenda} onClick={() => setFoto(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={fotos[foto].src} alt={fotos[foto].alt} />
            <figcaption>{fotos[foto].legenda} — {foto + 1} de {fotos.length}</figcaption>
          </figure>
          <button className="lb-fechar" type="button" onClick={() => setFoto(null)} aria-label="Fechar">×</button>
          <button className="lb-ant" type="button" onClick={(e) => { e.stopPropagation(); setFoto((foto + fotos.length - 1) % fotos.length) }} aria-label="Foto anterior">←</button>
          <button className="lb-prox" type="button" onClick={(e) => { e.stopPropagation(); setFoto((foto + 1) % fotos.length) }} aria-label="Próxima foto">→</button>
        </div>
      )}

      <a className="bolinha" href={wa('Olá, Doze Lugares! Quero saber sobre reservas no balcão.')} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp (98) 97001-2213"><WaIcon /></a>
    </div>
  )
}
