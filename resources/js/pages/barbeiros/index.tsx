import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

type Barbeiro = { id: number; nome: string; telefone?: string; email?: string; especialidade?: string; ativo: boolean };

export default function Barbeiros({ barbeiros }: { barbeiros: Barbeiro[] }) {
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Barbeiro | null>(null);
    const form = useForm({ nome: '', telefone: '', email: '', especialidade: '', ativo: true });
    const showForm = (item?: Barbeiro) => {
        setEditing(item ?? null);
        form.setData(item ? { nome: item.nome, telefone: item.telefone ?? '', email: item.email ?? '', especialidade: item.especialidade ?? '', ativo: item.ativo } : { nome: '', telefone: '', email: '', especialidade: '', ativo: true });
        setOpen(true);
    };
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        editing ? form.put(`/barbeiros/${editing.id}`, { onSuccess: () => setOpen(false) }) : form.post('/barbeiros', { onSuccess: () => setOpen(false) });
    };
    return <><Head title="Barbeiros" /><div className="p-4 md:p-6">
        <div className="mb-5 flex items-center justify-between"><div><h1 className="text-2xl font-semibold">Barbeiros</h1><p className="text-sm text-muted-foreground">Cadastro e especialidades da equipe.</p></div>
            <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><Button onClick={() => showForm()}>Novo barbeiro</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>{editing ? 'Editar barbeiro' : 'Novo barbeiro'}</DialogTitle></DialogHeader>
                <form onSubmit={submit} className="grid gap-4">
                    <div className="grid gap-2"><Label>Nome *</Label><Input value={form.data.nome} onChange={(e) => form.setData('nome', e.target.value)} required /></div>
                    <div className="grid gap-2 sm:grid-cols-2"><div className="grid gap-2"><Label>Telefone</Label><Input value={form.data.telefone} onChange={(e) => form.setData('telefone', e.target.value)} /></div><div className="grid gap-2"><Label>E-mail</Label><Input type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} /></div></div>
                    <div className="grid gap-2"><Label>Especialidade</Label><Input value={form.data.especialidade} onChange={(e) => form.setData('especialidade', e.target.value)} /></div>
                    <label className="flex items-center gap-2 text-sm"><Checkbox checked={form.data.ativo} onCheckedChange={(value) => form.setData('ativo', value === true)} />Ativo</label>
                    <DialogFooter><Button type="submit" disabled={form.processing}>{editing ? 'Salvar' : 'Cadastrar'}</Button></DialogFooter>
                </form>
            </DialogContent></Dialog>
        </div>
        <div className="overflow-x-auto rounded-xl border"><table className="w-full text-sm"><thead className="bg-muted/50"><tr><th className="p-3 text-left">Nome</th><th className="p-3 text-left">Especialidade</th><th className="p-3 text-left">Contato</th><th className="p-3 text-left">Status</th><th className="p-3 text-right">Ações</th></tr></thead>
            <tbody>{barbeiros.map((item) => <tr key={item.id} className="border-t"><td className="p-3 font-medium">{item.nome}</td><td className="p-3">{item.especialidade || '-'}</td><td className="p-3">{item.telefone || item.email || '-'}</td><td className="p-3">{item.ativo ? 'Ativo' : 'Inativo'}</td><td className="p-3 text-right"><Button variant="outline" size="sm" onClick={() => showForm(item)}>Editar</Button>{' '}<Button variant="destructive" size="sm" onClick={() => confirm('Excluir este barbeiro?') && router.delete(`/barbeiros/${item.id}`)}>Excluir</Button></td></tr>)}</tbody>
        </table>{barbeiros.length === 0 && <p className="p-5 text-center text-muted-foreground">Nenhum barbeiro cadastrado.</p>}</div>
    </div></>;
}
