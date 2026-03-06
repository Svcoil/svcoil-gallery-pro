export function Footer() {
  return (
    <section id="suporte" className="border-t border-zinc-800 bg-black/80 pb-28 pt-12">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Produtos</p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            <li>Impressões</li>
            <li>Álbuns Fotográficos</li>
            <li>Álbuns Gráficos</li>
            <li>Caixas</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Suporte</p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            <li>Termos de Uso</li>
            <li>Política de Privacidade</li>
            <li>Política de Armazenamento</li>
            <li>Contato</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Sua Conta</p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            <li>Meus Projetos</li>
            <li>Minhas Compras</li>
            <li>Minha Conta</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Atendimento</p>
          <p className="mt-4 text-sm text-zinc-400">WhatsApp: +55 11 99999-9999</p>
          <p className="mt-2 text-sm text-zinc-400">Seg - Sex, 8h às 18h</p>
          <p className="mt-5 text-xs text-zinc-500">© 2026 Encadernadora Premium</p>
        </div>
      </div>
    </section>
  )
}
