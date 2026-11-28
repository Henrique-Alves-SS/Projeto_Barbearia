import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';
import { CalendarDays, Scissors, UserRound, Users } from 'lucide-react';

type Props = {
    clientes: number;
    barbeiros: number;
    servicos: number;
    agendamentosHoje: number;
    proximos: Array<{ id: number; data_agendamento: string; client?: { nome: string }; employee?: { nome: string }; service?: { nome: string } }>;
};

export default function Dashboard({ clientes, barbeiros, servicos, agendamentosHoje, proximos }: Props) {
    const cards = [
        { title: 'Clientes', value: clientes, icon: Users },
        { title: 'Barbeiros', value: barbeiros, icon: UserRound },
        { title: 'Serviços', value: servicos, icon: Scissors },
        { title: 'Agendamentos hoje', value: agendamentosHoje, icon: CalendarDays },
    ];
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-semibold">Painel da barbearia</h1>
                    <p className="text-sm text-muted-foreground">Resumo geral dos cadastros e atendimentos.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map(({ title, value, icon: Icon }) => (
                        <div key={title} className="rounded-xl border bg-card p-5">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">{title}</span>
                                <Icon className="size-5 text-primary" />
                            </div>
                            <div className="mt-3 text-3xl font-bold">{value}</div>
                        </div>
                    ))}
                </div>
                <div className="rounded-xl border bg-card">
                    <div className="border-b p-5">
                        <h2 className="font-semibold">Próximos agendamentos</h2>
                    </div>
                    {proximos.length === 0 ? (
                        <p className="p-5 text-sm text-muted-foreground">Nenhum agendamento futuro.</p>
                    ) : (
                        <div className="divide-y">
                            {proximos.map((item) => (
                                <div key={item.id} className="grid gap-2 p-4 sm:grid-cols-3">
                                    <span>{item.client?.nome}</span>
                                    <span>{item.service?.nome} - {item.employee?.nome}</span>
                                    <span className="sm:text-right">{new Date(item.data_agendamento).toLocaleString('pt-BR')}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
