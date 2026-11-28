import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Item = { id: number; nome: string; preco?: number };
type Agendamento = { id: number; cliente_id: number; funcionario_id: number; servico_id: number; data_agendamento: string; status: string; observacoes?: string; client?: Item; employee?: Item; service?: Item };

export default function Agendamentos({ agendamentos, clientes, barbeiros, servicos, filters }: { agendamentos: Agendamento[]; clientes: Item[]; barbeiros: Item[]; servicos: Item[]; filters: Record<string, string> }) {
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Agendamento | null>(null);
    const form = useForm({ cliente_id: '', funcionario_id: '', servico_id: '', data_agendamento: '', status: 'agendado', observacoes: '' });
    const showForm = (item?: Agendamento) => {
        setEditing(item ?? null);
        form.setData(item ? { cliente_id: String(item.cliente_id), funcionario_id: String(item.funcionario_id), servico_id: String(item.servico_id), data_agendamento: item.data_agendamento.slice(0, 16), status: item.status, observacoes: item.observacoes ?? '' } : { cliente_id: '', funcionario_id: '', servico_id: '', data_agendamento: '', status: 'agendado', observacoes: '' });
        setOpen(true);
    };
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        editing ? form.put(`/agendamentos/${editing.id}`, { onSuccess: () => setOpen(false) }) : form.post('/agendamentos', { onSuccess: () => setOpen(false) });
    };
    const statusLabel: Record<string, string> = { agendado: 'Agendado', pendente: 'Agendado', confirmado: 'Agendado', concluido: 'Concluído', cancelado: 'Cancelado' };
    return <><Head title="Agendamentos" /><div className="p-4 md:p-6">
        <div className="mb-5 flex items-center justify-between"><div><h1 className="text-2xl font-semibold">Agendamentos</h1><p className="text-sm text-muted-foreground">Consulta, remarcação e cancelamento.</p></div>
            <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><Button onClick={() => showForm()}>Novo agendamento</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>{editing ? 'Editar agendamento' : 'Novo agendamento'}</DialogTitle></DialogHeader>
                <form onSubmit={submit} className="grid gap-4">
                    <div className="grid gap-2"><Label>Cliente *</Label><Select value={form.data.cliente_id} onValueChange={(value) => form.setData('cliente_id', value)}><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger><SelectContent>{clientes.map((item) => <SelectItem key={item.id} value={String(item.id)}>{item.nome}</SelectItem>)}</SelectContent></Select></div>
                    <div className="grid gap-2 sm:grid-cols-2"><div className="grid gap-2"><Label>Barbeiro *</Label><Select value={form.data.funcionario_id} onValueChange={(value) => form.setData('funcionario_id', value)}><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger><SelectContent>{barbeiros.map((item) => <SelectItem key={item.id} value={String(item.id)}>{item.nome}</SelectItem>)}</SelectContent></Select></div><div className="grid gap-2"><Label>Serviço *</Label><Select value={form.data.servico_id} onValueChange={(value) => form.setData('servico_id', value)}><SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger><SelectContent>{servicos.map((item) => <SelectItem key={item.id} value={String(item.id)}>{item.nome}</SelectItem>)}</SelectContent></Select></div></div>
                    <div className="grid gap-2 sm:grid-cols-2"><div className="grid gap-2"><Label>Data e hora *</Label><Input type="datetime-local" value={form.data.data_agendamento} onChange={(e) => form.setData('data_agendamento', e.target.value)} required /></div>{editing && <div className="grid gap-2"><Label>Status</Label><Select value={form.data.status} onValueChange={(value) => form.setData('status', value)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="agendado">Agendado</SelectItem><SelectItem value="concluido">Concluído</SelectItem><SelectItem value="cancelado">Cancelado</SelectItem></SelectContent></Select></div>}</div>
                    <div className="grid gap-2"><Label>Observações</Label><Input value={form.data.observacoes} onChange={(e) => form.setData('observacoes', e.target.value)} /></div>
                    <DialogFooter><Button type="submit" disabled={form.processing}>{editing ? 'Salvar' : 'Agendar'}</Button></DialogFooter>
                </form>
            </DialogContent></Dialog>
        </div>
        <div className="mb-4 grid gap-3 sm:grid-cols-3">
            <Input type="date" defaultValue={filters.data ?? ''} onChange={(e) => router.get('/agendamentos', { ...filters, data: e.target.value }, { preserveState: true, replace: true })} />
            <Select defaultValue={filters.cliente_id ?? ''} onValueChange={(value) => router.get('/agendamentos', { ...filters, cliente_id: value }, { preserveState: true, replace: true })}><SelectTrigger><SelectValue placeholder="Filtrar cliente" /></SelectTrigger><SelectContent>{clientes.map((item) => <SelectItem key={item.id} value={String(item.id)}>{item.nome}</SelectItem>)}</SelectContent></Select>
            <Select defaultValue={filters.funcionario_id ?? ''} onValueChange={(value) => router.get('/agendamentos', { ...filters, funcionario_id: value }, { preserveState: true, replace: true })}><SelectTrigger><SelectValue placeholder="Filtrar barbeiro" /></SelectTrigger><SelectContent>{barbeiros.map((item) => <SelectItem key={item.id} value={String(item.id)}>{item.nome}</SelectItem>)}</SelectContent></Select>
        </div>
        <div className="overflow-x-auto rounded-xl border"><table className="w-full text-sm"><thead className="bg-muted/50"><tr><th className="p-3 text-left">Data/hora</th><th className="p-3 text-left">Cliente</th><th className="p-3 text-left">Barbeiro</th><th className="p-3 text-left">Serviço</th><th className="p-3 text-left">Status</th><th className="p-3 text-right">Ações</th></tr></thead>
            <tbody>{agendamentos.map((item) => <tr key={item.id} className="border-t"><td className="p-3">{new Date(item.data_agendamento).toLocaleString('pt-BR')}</td><td className="p-3">{item.client?.nome}</td><td className="p-3">{item.employee?.nome}</td><td className="p-3">{item.service?.nome}</td><td className="p-3">{statusLabel[item.status] ?? item.status}</td><td className="p-3 text-right"><Button variant="outline" size="sm" onClick={() => showForm(item)}>Editar</Button>{' '}<Button variant="secondary" size="sm" disabled={item.status === 'cancelado'} onClick={() => confirm('Cancelar este agendamento?') && router.patch(`/agendamentos/${item.id}/cancelar`)}>Cancelar</Button>{' '}<Button variant="destructive" size="sm" onClick={() => confirm('Excluir este agendamento?') && router.delete(`/agendamentos/${item.id}`)}>Excluir</Button></td></tr>)}</tbody>
        </table>{agendamentos.length === 0 && <p className="p-5 text-center text-muted-foreground">Nenhum agendamento encontrado.</p>}</div>
    </div></>;
}
