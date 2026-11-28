import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Cliente = { id: number; nome: string; telefone?: string; email?: string; data_nascimento?: string; observacoes?: string };

export default function Clientes({ clientes, filters }: { clientes: Cliente[]; filters: { q?: string } }) {
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Cliente | null>(null);
    const form = useForm({ nome: '', telefone: '', email: '', data_nascimento: '', observacoes: '' });
    const showForm = (cliente?: Cliente) => {
        setEditing(cliente ?? null);
        form.setData(cliente ? { nome: cliente.nome, telefone: cliente.telefone ?? '', email: cliente.email ?? '', data_nascimento: cliente.data_nascimento ?? '', observacoes: cliente.observacoes ?? '' } : { nome: '', telefone: '', email: '', data_nascimento: '', observacoes: '' });
        setOpen(true);
    };
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        editing ? form.put(`/clientes/${editing.id}`, { onSuccess: () => setOpen(false) }) : form.post('/clientes', { onSuccess: () => setOpen(false) });
    };
    return (
        <>
            <Head title="Clientes" />
            <div className="p-4 md:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div><h1 className="text-2xl font-semibold">Clientes</h1><p className="text-sm text-muted-foreground">Cadastro e atualização dos clientes.</p></div>
                    <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><Button onClick={() => showForm()}>Novo cliente</Button></DialogTrigger>
                        <DialogContent><DialogHeader><DialogTitle>{editing ? 'Editar cliente' : 'Novo cliente'}</DialogTitle></DialogHeader>
                            <form onSubmit={submit} className="grid gap-4">
                                <div className="grid gap-2"><Label>Nome *</Label><Input value={form.data.nome} onChange={(e) => form.setData('nome', e.target.value)} required /></div>
                                <div className="grid gap-2 sm:grid-cols-2"><div className="grid gap-2"><Label>Telefone</Label><Input value={form.data.telefone} onChange={(e) => form.setData('telefone', e.target.value)} /></div><div className="grid gap-2"><Label>E-mail</Label><Input type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} /></div></div>
                                <div className="grid gap-2"><Label>Data de nascimento</Label><Input type="date" value={form.data.data_nascimento} onChange={(e) => form.setData('data_nascimento', e.target.value)} /></div>
                                <div className="grid gap-2"><Label>Observações</Label><Input value={form.data.observacoes} onChange={(e) => form.setData('observacoes', e.target.value)} /></div>
                                <DialogFooter><Button type="submit" disabled={form.processing}>{editing ? 'Salvar' : 'Cadastrar'}</Button></DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
                <div className="mb-4"><Input defaultValue={filters.q ?? ''} placeholder="Buscar por nome, telefone ou e-mail" onChange={(e) => router.get('/clientes', { q: e.target.value }, { preserveState: true, replace: true })} /></div>
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-sm"><thead className="bg-muted/50"><tr><th className="p-3 text-left">Nome</th><th className="p-3 text-left">Telefone</th><th className="p-3 text-left">E-mail</th><th className="p-3 text-right">Ações</th></tr></thead>
                        <tbody>{clientes.map((cliente) => <tr key={cliente.id} className="border-t"><td className="p-3 font-medium">{cliente.nome}</td><td className="p-3">{cliente.telefone || '-'}</td><td className="p-3">{cliente.email || '-'}</td><td className="p-3 text-right"><Button variant="outline" size="sm" onClick={() => showForm(cliente)}>Editar</Button>{' '}<Button variant="destructive" size="sm" onClick={() => confirm('Excluir este cliente?') && router.delete(`/clientes/${cliente.id}`)}>Excluir</Button></td></tr>)}</tbody>
                    </table>
                    {clientes.length === 0 && <p className="p-5 text-center text-muted-foreground">Nenhum cliente cadastrado.</p>}
                </div>
            </div>
        </>
    );
}
