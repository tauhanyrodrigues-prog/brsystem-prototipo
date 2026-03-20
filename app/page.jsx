import React, { useMemo, useState } from "react";

const statusStyles = {
  pago: "bg-green-100 text-green-700 border-green-200",
  aguardando: "bg-yellow-100 text-yellow-700 border-yellow-200",
  recusado: "bg-red-100 text-red-700 border-red-200",
  finalizado: "bg-slate-100 text-slate-700 border-slate-200",
  em_andamento: "bg-blue-100 text-blue-700 border-blue-200",
};

const initialPayables = [
  { id: 1, centroCusto: "CMV Produtos Alimentícios", fornecedor: "Gráfica União", valor: 780, banco: "Caixa", formaPagamento: "Boleto", descricao: "Impressão de panfletos previdenciários", status: "pago", anexo: "boleto_grafica.pdf" },
  { id: 2, centroCusto: "Marketing", fornecedor: "Meta Ads", valor: 450, banco: "Itaú", formaPagamento: "Pix", descricao: "Campanha de captação", status: "aguardando", anexo: "comprovante_meta.png" },
  { id: 3, centroCusto: "Tecnologia", fornecedor: "Sistema Interno", valor: 220, banco: "Nubank", formaPagamento: "Cartão", descricao: "Ferramenta mensal de apoio", status: "recusado", anexo: "nota_fiscal.pdf" },
];

const initialReceivables = [
  { id: 1, cliente: "Maria da Silva", formaPagamento: "Pix", valorPago: 500, dividaOriginal: 1600, saldoDevedor: 1100, status: "aguardando", anexo: "comprovante_maria.pdf", descricao: "Entrada da negociação" },
  { id: 2, cliente: "João Pereira", formaPagamento: "Boleto", valorPago: 300, dividaOriginal: 900, saldoDevedor: 600, status: "pago", anexo: "boleto_joao.pdf", descricao: "Parcela fevereiro" },
  { id: 3, cliente: "Ana Souza", formaPagamento: "Pix", valorPago: 0, dividaOriginal: 1250, saldoDevedor: 1250, status: "aguardando", anexo: "-", descricao: "Aguardando primeiro pagamento" },
];

const initialFunnel = [
  { etapa: "Novos leads", quantidade: 42 },
  { etapa: "Em contato", quantidade: 24 },
  { etapa: "Documentação", quantidade: 13 },
  { etapa: "Fechados", quantidade: 8 },
];

const initialTasks = [
  { id: 1, usuario: "Tauhany", setor: "Financeiro", tarefa: "Conferir comprovantes", data: "20/03/2026", concluida: false },
  { id: 2, usuario: "Léo", setor: "TI", tarefa: "Revisar fluxo do dashboard", data: "20/03/2026", concluida: true },
  { id: 3, usuario: "Dra. Thaina", setor: "Jurídico", tarefa: "Validar relatório comercial", data: "21/03/2026", concluida: false },
];

function Currency({ value }) {
  return <span>{value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>;
}

function Card({ children, className = "" }) {
  return <div className={`rounded-3xl border border-slate-200 bg-white shadow-sm ${className}`}>{children}</div>;
}
function CardHeader({ children, className = "" }) {
  return <div className={`p-5 pb-0 ${className}`}>{children}</div>;
}
function CardContent({ children, className = "" }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}
function Button({ children, className = "", variant = "default", ...props }) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition";
  const style = variant === "outline" ? "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50" : "bg-slate-900 text-white hover:bg-slate-800";
  return <button className={`${base} ${style} ${className}`} {...props}>{children}</button>;
}
function Input(props) {
  return <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500" {...props} />;
}
function Textarea(props) {
  return <textarea className="mt-1 min-h-[96px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500" {...props} />;
}
function Label({ children }) {
  return <label className="text-sm font-medium text-slate-700">{children}</label>;
}
function Badge({ children, className = "" }) {
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${className}`}>{children}</span>;
}
function StatusBadge({ status }) {
  const labels = { pago: "Pago", aguardando: "Aguardando", recusado: "Recusado", finalizado: "Finalizado", em_andamento: "Em andamento" };
  return <Badge className={statusStyles[status] || "bg-slate-100 text-slate-700 border-slate-200"}>{labels[status] || status}</Badge>;
}
function StatCard({ title, value, subtitle }) {
  return (
    <Card className="rounded-2xl">
      <CardContent>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
        {subtitle ? <p className="mt-1 text-xs text-slate-500">{subtitle}</p> : null}
      </CardContent>
    </Card>
  );
}

export default function Page() {
  const [isLogged, setIsLogged] = useState(false);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([
    { id: 1, nome: "Tauhany", login: "admin", senha: "123456", perfil: "Administradora" },
    { id: 2, nome: "Léo", login: "leo.ti", senha: "123456", perfil: "TI" },
  ]);
  const [currentUser, setCurrentUser] = useState(null);
  const [menuMode, setMenuMode] = useState("top");
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [financeTab, setFinanceTab] = useState("pagar");
  const [showPayableModal, setShowPayableModal] = useState(false);
  const [showReceivableModal, setShowReceivableModal] = useState(false);
  const [payables, setPayables] = useState(initialPayables);
  const [receivables, setReceivables] = useState(initialReceivables);
  const [tasks, setTasks] = useState(initialTasks);
  const [payableForm, setPayableForm] = useState({ centroCusto: "", fornecedor: "", valor: "", banco: "", formaPagamento: "", descricao: "", status: "aguardando", anexo: "" });
  const [receivableForm, setReceivableForm] = useState({ cliente: "", formaPagamento: "", valorPago: "", dividaOriginal: "", status: "aguardando", anexo: "", descricao: "" });

  const totals = useMemo(() => {
    const entradas = receivables.reduce((acc, item) => acc + Number(item.valorPago || 0), 0);
    const saidas = payables.reduce((acc, item) => acc + Number(item.valor || 0), 0);
    const inadimplentes = receivables.filter((item) => Number(item.saldoDevedor) > 0).length;
    return { entradas, saidas, saldo: entradas - saidas, inadimplentes };
  }, [payables, receivables]);

  const handleLogin = (e) => {
    e.preventDefault();
    const foundUser = users.find((user) => user.login === login && user.senha === password);
    if (foundUser) {
      setCurrentUser(foundUser);
      setIsLogged(true);
    }
  };

  const createAdminUser = () => {
    if (!login || !password) return;
    const newUser = { id: Date.now(), nome: "Novo Administrador", login, senha: password, perfil: "Administradora" };
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    setIsLogged(true);
  };

  const addPayable = () => {
    if (!payableForm.centroCusto || !payableForm.fornecedor || !payableForm.valor) return;
    setPayables((prev) => [{ id: Date.now(), ...payableForm, valor: Number(payableForm.valor) }, ...prev]);
    setPayableForm({ centroCusto: "", fornecedor: "", valor: "", banco: "", formaPagamento: "", descricao: "", status: "aguardando", anexo: "" });
    setShowPayableModal(false);
  };

  const addReceivable = () => {
    if (!receivableForm.cliente || !receivableForm.valorPago || !receivableForm.dividaOriginal) return;
    const valorPago = Number(receivableForm.valorPago);
    const dividaOriginal = Number(receivableForm.dividaOriginal);
    setReceivables((prev) => [{ id: Date.now(), ...receivableForm, valorPago, dividaOriginal, saldoDevedor: Math.max(dividaOriginal - valorPago, 0) }, ...prev]);
    setReceivableForm({ cliente: "", formaPagamento: "", valorPago: "", dividaOriginal: "", status: "aguardando", anexo: "", descricao: "" });
    setShowReceivableModal(false);
  };

  const toggleTask = (id) => setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, concluida: !task.concluida } : task)));

  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "financeiro", label: "Financeiro" },
    { id: "comercial", label: "Funil Comercial" },
    { id: "agenda", label: "Agenda" },
    { id: "relatorios", label: "Relatórios" },
  ];

  function renderNav() {
    if (menuMode === "side") {
      return (
        <aside className="w-full max-w-[260px] rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]">
          <div className="mb-6 px-2 pt-2">
            <p className="text-lg font-semibold text-slate-900">BRSystem</p>
            <p className="text-xs text-slate-500">Protótipo para apresentação</p>
          </div>
          <div className="space-y-2">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => setCurrentPage(item.id)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${currentPage === item.id ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"}`}>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </aside>
      );
    }

    return (
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold text-slate-900">BRSystem</p>
            <p className="text-xs text-slate-500">Protótipo para apresentação</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <Button key={item.id} variant={currentPage === item.id ? "default" : "outline"} onClick={() => setCurrentPage(item.id)}>{item.label}</Button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  function DashboardPage() {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Entradas" value={<Currency value={totals.entradas} />} subtitle="Contas a receber lançadas" />
          <StatCard title="Saídas" value={<Currency value={totals.saidas} />} subtitle="Contas a pagar lançadas" />
          <StatCard title="Saldo" value={<Currency value={totals.saldo} />} subtitle="Entradas menos saídas" />
          <StatCard title="Inadimplentes" value={totals.inadimplentes} subtitle="Clientes com saldo em aberto" />
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2"><CardHeader><h2 className="text-lg font-semibold">Resumo das movimentações</h2></CardHeader><CardContent><div className="space-y-4">{[{ nome: "Entradas", valor: totals.entradas }, { nome: "Saídas", valor: totals.saidas }, { nome: "Saldo", valor: Math.max(totals.saldo, 0) }].map((item) => { const max = Math.max(totals.entradas, totals.saidas, Math.max(totals.saldo, 0), 1); return (<div key={item.nome}><div className="mb-2 flex items-center justify-between text-sm text-slate-600"><span>{item.nome}</span><span className="font-medium text-slate-900"><Currency value={item.valor} /></span></div><div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-slate-900" style={{ width: `${(item.valor / max) * 100}%` }} /></div></div>); })}</div></CardContent></Card>
          <Card><CardHeader><h2 className="text-lg font-semibold">Funil comercial</h2></CardHeader><CardContent className="space-y-4">{initialFunnel.map((item) => <div key={item.etapa} className="rounded-2xl border border-slate-200 p-4"><div className="flex items-center justify-between"><p className="text-sm text-slate-600">{item.etapa}</p><Badge className="bg-slate-900 text-white border-slate-900">{item.quantidade}</Badge></div></div>)}</CardContent></Card>
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          <Card><CardHeader><h2 className="text-lg font-semibold">Agenda de tarefas</h2></CardHeader><CardContent className="space-y-3">{tasks.map((task) => <div key={task.id} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4"><input type="checkbox" checked={task.concluida} onChange={() => toggleTask(task.id)} className="mt-1" /><div className="flex-1"><p className={`font-medium ${task.concluida ? "line-through text-slate-400" : "text-slate-900"}`}>{task.tarefa}</p><p className="text-sm text-slate-500">{task.usuario} • {task.setor} • {task.data}</p></div></div>)}</CardContent></Card>
          <Card><CardHeader><h2 className="text-lg font-semibold">Últimos lançamentos</h2></CardHeader><CardContent className="space-y-3">{payables.slice(0, 3).map((item) => <div key={item.id} className="rounded-2xl border border-slate-200 p-4"><div className="flex items-center justify-between gap-3"><div><p className="font-medium text-slate-900">{item.fornecedor}</p><p className="text-sm text-slate-500">{item.centroCusto}</p></div><StatusBadge status={item.status} /></div><p className="mt-2 text-sm text-slate-600">{item.descricao}</p><p className="mt-2 text-base font-semibold text-slate-900"><Currency value={item.valor} /></p></div>)}</CardContent></Card>
        </div>
      </div>
    );
  }

  function Modal({ open, onClose, title, children }) {
    if (!open) return null;
    return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"><div className="w-full max-w-3xl rounded-3xl bg-white p-5 shadow-2xl"><div className="mb-4 flex items-center justify-between"><h3 className="text-lg font-semibold">{title}</h3><button onClick={onClose} className="text-slate-500">Fechar</button></div>{children}</div></div>;
  }

  function FinanceiroPage() {
    return (
      <div className="space-y-6">
        <div className="grid w-full grid-cols-2 rounded-2xl bg-slate-100 p-1">
          <button onClick={() => setFinanceTab("pagar")} className={`rounded-2xl px-4 py-2 text-sm ${financeTab === "pagar" ? "bg-white shadow" : "text-slate-600"}`}>Contas a pagar</button>
          <button onClick={() => setFinanceTab("receber")} className={`rounded-2xl px-4 py-2 text-sm ${financeTab === "receber" ? "bg-white shadow" : "text-slate-600"}`}>Contas a receber</button>
        </div>

        {financeTab === "pagar" ? (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between"><h2 className="text-lg font-semibold">Lançar conta a pagar</h2><Button onClick={() => setShowPayableModal(true)}>Testar lançamento</Button></CardHeader>
            <CardContent><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="px-2 py-3">Centro de custo</th><th className="px-2 py-3">Fornecedor</th><th className="px-2 py-3">Valor</th><th className="px-2 py-3">Banco</th><th className="px-2 py-3">Pagamento</th><th className="px-2 py-3">Descrição</th><th className="px-2 py-3">Anexo</th><th className="px-2 py-3">Status</th></tr></thead><tbody>{payables.map((item) => <tr key={item.id} className="border-b last:border-0"><td className="px-2 py-3">{item.centroCusto}</td><td className="px-2 py-3">{item.fornecedor}</td><td className="px-2 py-3"><Currency value={item.valor} /></td><td className="px-2 py-3">{item.banco}</td><td className="px-2 py-3">{item.formaPagamento}</td><td className="max-w-[220px] truncate px-2 py-3">{item.descricao}</td><td className="px-2 py-3">{item.anexo || "-"}</td><td className="px-2 py-3"><StatusBadge status={item.status} /></td></tr>)}</tbody></table></div></CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between"><h2 className="text-lg font-semibold">Lançar conta a receber</h2><Button onClick={() => setShowReceivableModal(true)}>Testar recebimento</Button></CardHeader>
            <CardContent><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="px-2 py-3">Cliente</th><th className="px-2 py-3">Pagamento</th><th className="px-2 py-3">Valor pago</th><th className="px-2 py-3">Dívida original</th><th className="px-2 py-3">Saldo devedor</th><th className="px-2 py-3">Descrição</th><th className="px-2 py-3">Anexo</th><th className="px-2 py-3">Status</th></tr></thead><tbody>{receivables.map((item) => <tr key={item.id} className="border-b last:border-0"><td className="px-2 py-3">{item.cliente}</td><td className="px-2 py-3">{item.formaPagamento}</td><td className="px-2 py-3"><Currency value={item.valorPago} /></td><td className="px-2 py-3"><Currency value={item.dividaOriginal} /></td><td className="px-2 py-3"><Currency value={item.saldoDevedor} /></td><td className="max-w-[220px] truncate px-2 py-3">{item.descricao}</td><td className="px-2 py-3">{item.anexo || "-"}</td><td className="px-2 py-3"><StatusBadge status={item.status} /></td></tr>)}</tbody></table></div></CardContent>
          </Card>
        )}

        <Modal open={showPayableModal} onClose={() => setShowPayableModal(false)} title="Novo lançamento - contas a pagar">
          <div className="grid gap-4 md:grid-cols-2">
            <div><Label>Centro de custo</Label><Input value={payableForm.centroCusto} onChange={(e) => setPayableForm({ ...payableForm, centroCusto: e.target.value })} placeholder="Ex.: Marketing" /></div>
            <div><Label>Fornecedor</Label><Input value={payableForm.fornecedor} onChange={(e) => setPayableForm({ ...payableForm, fornecedor: e.target.value })} placeholder="Nome do fornecedor" /></div>
            <div><Label>Valor gasto</Label><Input type="number" value={payableForm.valor} onChange={(e) => setPayableForm({ ...payableForm, valor: e.target.value })} placeholder="0,00" /></div>
            <div><Label>Banco</Label><Input value={payableForm.banco} onChange={(e) => setPayableForm({ ...payableForm, banco: e.target.value })} placeholder="Ex.: Caixa" /></div>
            <div><Label>Forma de pagamento</Label><select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" value={payableForm.formaPagamento} onChange={(e) => setPayableForm({ ...payableForm, formaPagamento: e.target.value })}><option value="">Selecione</option><option>Pix</option><option>Boleto</option><option>Cartão</option><option>Transferência</option></select></div>
            <div><Label>Status</Label><select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" value={payableForm.status} onChange={(e) => setPayableForm({ ...payableForm, status: e.target.value })}><option value="pago">Pago</option><option value="aguardando">Aguardando</option><option value="recusado">Recusado</option><option value="finalizado">Finalizado</option></select></div>
            <div className="md:col-span-2"><Label>Descrição</Label><Textarea value={payableForm.descricao} onChange={(e) => setPayableForm({ ...payableForm, descricao: e.target.value })} placeholder="Descreva o lançamento" /></div>
            <div className="md:col-span-2"><Label>Anexo</Label><Input value={payableForm.anexo} onChange={(e) => setPayableForm({ ...payableForm, anexo: e.target.value })} placeholder="Nome do boleto, comprovante ou arquivo" /></div>
          </div>
          <div className="mt-4 flex justify-end"><Button onClick={addPayable}>Salvar lançamento</Button></div>
        </Modal>

        <Modal open={showReceivableModal} onClose={() => setShowReceivableModal(false)} title="Novo lançamento - contas a receber">
          <div className="grid gap-4 md:grid-cols-2">
            <div><Label>Cliente cadastrado</Label><Input value={receivableForm.cliente} onChange={(e) => setReceivableForm({ ...receivableForm, cliente: e.target.value })} placeholder="Nome do cliente" /></div>
            <div><Label>Forma de pagamento</Label><select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" value={receivableForm.formaPagamento} onChange={(e) => setReceivableForm({ ...receivableForm, formaPagamento: e.target.value })}><option value="">Selecione</option><option>Pix</option><option>Boleto</option><option>Cartão</option><option>Transferência</option></select></div>
            <div><Label>Valor pago</Label><Input type="number" value={receivableForm.valorPago} onChange={(e) => setReceivableForm({ ...receivableForm, valorPago: e.target.value })} placeholder="0,00" /></div>
            <div><Label>Dívida original</Label><Input type="number" value={receivableForm.dividaOriginal} onChange={(e) => setReceivableForm({ ...receivableForm, dividaOriginal: e.target.value })} placeholder="0,00" /></div>
            <div><Label>Status</Label><select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" value={receivableForm.status} onChange={(e) => setReceivableForm({ ...receivableForm, status: e.target.value })}><option value="pago">Pago</option><option value="aguardando">Aguardando</option><option value="recusado">Recusado</option><option value="finalizado">Finalizado</option></select></div>
            <div><Label>Anexo</Label><Input value={receivableForm.anexo} onChange={(e) => setReceivableForm({ ...receivableForm, anexo: e.target.value })} placeholder="Nome do comprovante" /></div>
            <div className="md:col-span-2"><Label>Descrição</Label><Textarea value={receivableForm.descricao} onChange={(e) => setReceivableForm({ ...receivableForm, descricao: e.target.value })} placeholder="Detalhes do recebimento" /></div>
          </div>
          <div className="mt-4 flex justify-end"><Button onClick={addReceivable}>Salvar recebimento</Button></div>
        </Modal>
      </div>
    );
  }

  function ComercialPage() {
    return <div className="grid gap-6 lg:grid-cols-2"><Card><CardHeader><h2 className="text-lg font-semibold">Funil do comercial</h2></CardHeader><CardContent className="space-y-4">{initialFunnel.map((item, index) => <div key={item.etapa} className="rounded-2xl border border-slate-200 p-4"><div className="mb-2 flex items-center justify-between"><p className="font-medium text-slate-900">{item.etapa}</p><Badge className="bg-slate-900 text-white border-slate-900">{item.quantidade}</Badge></div><div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-slate-900" style={{ width: `${100 - index * 18}%` }} /></div></div>)}</CardContent></Card><Card><CardHeader><h2 className="text-lg font-semibold">Resumo do setor</h2></CardHeader><CardContent className="grid gap-4 sm:grid-cols-2"><StatCard title="Leads" value="42" subtitle="Entrada no mês" /><StatCard title="Fechamentos" value="8" subtitle="Contratos assinados" /></CardContent></Card></div>;
  }

  function AgendaPage() {
    return <Card><CardHeader><h2 className="text-lg font-semibold">Agenda com tarefas por usuário</h2></CardHeader><CardContent><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="px-2 py-3">Usuário</th><th className="px-2 py-3">Setor</th><th className="px-2 py-3">Tarefa</th><th className="px-2 py-3">Data</th><th className="px-2 py-3">Status</th></tr></thead><tbody>{tasks.map((task) => <tr key={task.id} className="border-b last:border-0"><td className="px-2 py-3">{task.usuario}</td><td className="px-2 py-3">{task.setor}</td><td className="px-2 py-3">{task.tarefa}</td><td className="px-2 py-3">{task.data}</td><td className="px-2 py-3">{task.concluida ? <StatusBadge status="finalizado" /> : <StatusBadge status="em_andamento" />}</td></tr>)}</tbody></table></div></CardContent></Card>;
  }

  function RelatoriosPage() {
    return <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">{[{ nome: "Jurídico", descricao: "Prazos, processos e acompanhamentos" }, { nome: "Comercial", descricao: "Leads, contatos e fechamentos" }, { nome: "Financeiro", descricao: "Entradas, saídas e fluxo" }, { nome: "Inadimplentes", descricao: "Clientes com saldo em aberto" }].map((item) => <Card key={item.nome}><CardContent><p className="mt-1 text-lg font-semibold text-slate-900">{item.nome}</p><p className="mt-2 text-sm text-slate-500">{item.descricao}</p><Button variant="outline" className="mt-4 w-full">Visualizar relatório</Button></CardContent></Card>)}</div>;
  }

  function renderPage() {
    switch (currentPage) {
      case "financeiro": return <FinanceiroPage />;
      case "comercial": return <ComercialPage />;
      case "agenda": return <AgendaPage />;
      case "relatorios": return <RelatoriosPage />;
      default: return <DashboardPage />;
    }
  }

  if (!isLogged) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 md:p-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <div className="flex items-center"><div><Badge className="border-slate-900 bg-slate-900 text-white">Protótipo interativo</Badge><h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900">BRSystem</h1><p className="mt-4 max-w-xl text-base leading-7 text-slate-600">Sistema de visualização e teste com login, dashboard, financeiro, funil comercial, agenda por usuário e relatórios.</p><div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"><p className="font-medium text-slate-900">Para testar</p><p className="mt-2 text-sm text-slate-600">Entre como administradora para testar o sistema ou crie um novo login e senha de administradora para simular o acesso do TI.</p></div></div></div>
          <Card className="rounded-[28px]"><CardHeader><h2 className="text-2xl font-semibold">Entrar no sistema</h2></CardHeader><CardContent><form onSubmit={handleLogin} className="space-y-4"><div><Label>Login</Label><Input value={login} onChange={(e) => setLogin(e.target.value)} placeholder="Digite seu login" /></div><div><Label>Senha</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Digite sua senha" /></div><div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600"><p className="font-medium text-slate-900">Acesso atual para teste</p><p className="mt-1">Login: <span className="font-semibold">admin</span></p><p>Senha: <span className="font-semibold">123456</span></p></div><div><Label>Posição do menu para teste</Label><select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" value={menuMode} onChange={(e) => setMenuMode(e.target.value)}><option value="top">Menu em cima</option><option value="side">Menu lateral</option></select></div><div className="grid gap-3"><Button type="submit" className="w-full">Acessar sistema</Button><Button type="button" variant="outline" className="w-full" onClick={createAdminUser}>Criar login e senha de administradora</Button></div></form></CardContent></Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className={`mx-auto max-w-7xl ${menuMode === "side" ? "lg:flex lg:gap-6" : ""}`}>
        {renderNav()}
        <main className="flex-1">
          <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xl font-semibold text-slate-900">Ambiente de teste</p><p className="text-sm text-slate-500">Você pode apresentar com menu superior ou lateral.</p>{currentUser ? <p className="text-xs text-slate-500">Logada como: <span className="font-medium text-slate-900">{currentUser.nome}</span> • {currentUser.perfil}</p> : null}</div><div className="flex gap-2"><Button variant="outline" onClick={() => setMenuMode(menuMode === "side" ? "top" : "side")}>Trocar menu</Button><Button onClick={() => { setIsLogged(false); setCurrentUser(null); setLogin(""); setPassword(""); }}>Sair</Button></div></div>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
