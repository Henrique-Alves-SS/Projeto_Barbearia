import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

type Servico = { id: number; nome: string; descricao?: string; preco: number; duracao_minutos: number; ativo: boolean };

export default function Servicos({ servicos }: { servicos: Servico[] }) {
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Servico | null>(null);
    const form = useForm({ nome: '', descricao: '', preco: '', duracao_minutos: '', ativo: true });
    const showForm = (item?: Servico) => {
        setEditing(item ?? null);
        form.setData(item ? { nome: item.nome, descricao: item.descricao ?? '', preco: String(item.preco), duracao_minutos: String(item.duracao_minutos), ativo: item.ativo } : { nome: '', descricao: '', preco: '', duracao_minutos: '', ativo: true });
        setOpen(true);
    };
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        editing ? form.put(`/servicos/${editing.id}`, { onSuccess: () => setOpen(false) }) : form.post('/servicos', { onSuccess: () => setOpen(false) });
    };
    return <><Head title="Serviços" /><div className="p-4 md:p-6">
        <div className="mb-5 flex items-center justify-between"><div><h1 className="text-2xl font-semibold">Serviços</h1><p className="text-sm text-muted-foreground">Preços e duração dos atendimentos.</p></div>
            <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><Button onClick={() => showForm()}>Novo serviço</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>{editing ? 'Editar serviço' : 'Novo serviço'}</DialogTitle></DialogHeader>
                <form onSubmit={submit} className="grid gap-4">
                    <div className="grid gap-2"><Label>Nome *</Label><Input value={form.data.nome} onChange={(e) => form.setData('nome', e.target.value)} required /></div>
                    <div className="grid gap-2"><Label>Descrição</Label><Input value={form.data.descricao} onChange={(e) => form.setData('descricao', e.target.value)} /></div>
                    <div className="grid gap-2 sm:grid-cols-2"><div className="grid gap-2"><Label>Preço (R$) *</Label><Input type="number" min="0" step="0.01" value={form.data.preco} onChange={(e) => form.setData('preco', e.target.value)} required /></div><div className="grid gap-2"><Label>Duração (minutos) *</Label><Input type="number" min="1" value={form.data.duracao_minutos} onChange={(e) => form.setData('duracao_minutos', e.target.value)} required /></div></div>
                    <label className="flex items-center gap-2 text-sm"><Checkbox checked={form.data.ativo} onCheckedChange={(value) => form.setData('ativo', value === true)} />Ativo</label>
                    <DialogFooter><Button type="submit" disabled={form.processing}>{editing ? 'Salvar' : 'Cadastrar'}</Button></DialogFooter>
                </form>
            </DialogContent></Dialog>
        </div>
        <div className="overflow-x-auto rounded-xl border"><table className="w-full text-sm"><thead className="bg-muted/50"><tr><th className="p-3 text-left">Serviço</th><th className="p-3 text-left">Preço</th><th className="p-3 text-left">Duração</th><th className="p-3 text-left">Status</th><th className="p-3 text-right">Ações</th></tr></thead>
            <tbody>{servicos.map((item) => <tr key={item.id} className="border-t"><td className="p-3 font-medium">{item.nome}</td><td className="p-3">R$ {Number(item.preco).toFixed(2)}</td><td className="p-3">{item.duracao_minutos} min</td><td className="p-3">{item.ativo ? 'Ativo' : 'Inativo'}</td><td className="p-3 text-right"><Button variant="outline" size="sm" onClick={() => showForm(item)}>Editar</Button>{' '}<Button variant="destructive" size="sm" onClick={() => confirm('Excluir este serviço?') && router.delete(`/servicos/${item.id}`)}>Excluir</Button></td></tr>)}</tbody>
        </table>{servicos.length === 0 && <p className="p-5 text-center text-muted-foreground">Nenhum serviço cadastrado.</p>}</div>
    </div></>;
}
