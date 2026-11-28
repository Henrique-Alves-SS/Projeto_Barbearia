<?php

namespace App\Http\Controllers\Barber;

use App\Http\Controllers\Controller;
use App\Models\BarberService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ServicoController extends Controller
{
    public function index()
    {
        return Inertia::render('servicos/index', [
            'servicos' => BarberService::orderBy('nome')->get(),
        ]);
    }

    public function store(Request $request)
    {
        BarberService::create($request->validate([
            'nome' => ['required', 'string', 'max:255'],
            'descricao' => ['nullable', 'string'],
            'preco' => ['required', 'numeric', 'min:0'],
            'duracao_minutos' => ['required', 'integer', 'min:1', 'max:1440'],
            'ativo' => ['boolean'],
        ]));
        return redirect()->route('servicos.index')->with('success', 'Serviço cadastrado com sucesso.');
    }

    public function update(Request $request, BarberService $servico)
    {
        $servico->update($request->validate([
            'nome' => ['required', 'string', 'max:255'],
            'descricao' => ['nullable', 'string'],
            'preco' => ['required', 'numeric', 'min:0'],
            'duracao_minutos' => ['required', 'integer', 'min:1', 'max:1440'],
            'ativo' => ['boolean'],
        ]));
        return redirect()->route('servicos.index')->with('success', 'Serviço atualizado com sucesso.');
    }

    public function destroy(BarberService $servico)
    {
        $servico->delete();
        return redirect()->route('servicos.index')->with('success', 'Serviço excluído com sucesso.');
    }
}
