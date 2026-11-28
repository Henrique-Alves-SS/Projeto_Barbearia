<?php

namespace App\Http\Controllers\Barber;

use App\Http\Controllers\Controller;
use App\Models\BarberAppointment;
use App\Models\BarberClient;
use App\Models\BarberEmployee;
use App\Models\BarberService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AgendamentoController extends Controller
{
    public function index(Request $request)
    {
        $agendamentos = BarberAppointment::with(['client', 'employee', 'service'])
            ->when($request->data, fn ($q, $value) => $q->whereDate('data_agendamento', $value))
            ->when($request->cliente_id, fn ($q, $value) => $q->where('cliente_id', $value))
            ->when($request->funcionario_id, fn ($q, $value) => $q->where('funcionario_id', $value))
            ->orderByDesc('data_agendamento')
            ->get();

        return Inertia::render('agendamentos/index', [
            'agendamentos' => $agendamentos,
            'clientes' => BarberClient::orderBy('nome')->get(['id', 'nome']),
            'barbeiros' => BarberEmployee::where('ativo', true)->orderBy('nome')->get(['id', 'nome']),
            'servicos' => BarberService::where('ativo', true)->orderBy('nome')->get(['id', 'nome', 'preco', 'duracao_minutos']),
            'filters' => $request->only(['data', 'cliente_id', 'funcionario_id']),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'cliente_id' => ['required', 'exists:clientes,id'],
            'funcionario_id' => ['required', 'exists:funcionarios,id'],
            'servico_id' => ['required', 'exists:servicos,id'],
            'data_agendamento' => ['required', 'date'],
            'observacoes' => ['nullable', 'string'],
        ]);
        $data['status'] = 'agendado';
        $data['valor_total'] = BarberService::findOrFail($data['servico_id'])->preco;
        BarberAppointment::create($data);
        return redirect()->route('agendamentos.index')->with('success', 'Agendamento realizado com sucesso.');
    }

    public function update(Request $request, BarberAppointment $agendamento)
    {
        $data = $request->validate([
            'cliente_id' => ['required', 'exists:clientes,id'],
            'funcionario_id' => ['required', 'exists:funcionarios,id'],
            'servico_id' => ['required', 'exists:servicos,id'],
            'data_agendamento' => ['required', 'date'],
            'status' => ['required', 'in:agendado,concluido,cancelado'],
            'observacoes' => ['nullable', 'string'],
        ]);
        $data['valor_total'] = BarberService::findOrFail($data['servico_id'])->preco;
        $agendamento->update($data);
        return redirect()->route('agendamentos.index')->with('success', 'Agendamento atualizado com sucesso.');
    }

    public function destroy(BarberAppointment $agendamento)
    {
        $agendamento->delete();
        return redirect()->route('agendamentos.index')->with('success', 'Agendamento excluído com sucesso.');
    }

    public function cancelar(BarberAppointment $agendamento)
    {
        $agendamento->update(['status' => 'cancelado']);
        return back()->with('success', 'Agendamento cancelado.');
    }

    public function remarcar(Request $request, BarberAppointment $agendamento)
    {
        $data = $request->validate(['data_agendamento' => ['required', 'date']]);
        $agendamento->update(['data_agendamento' => $data['data_agendamento'], 'status' => 'agendado']);
        return back()->with('success', 'Agendamento remarcado.');
    }
}
