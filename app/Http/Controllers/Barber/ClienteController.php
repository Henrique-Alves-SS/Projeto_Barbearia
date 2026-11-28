<?php

namespace App\Http\Controllers\Barber;

use App\Http\Controllers\Controller;
use App\Models\BarberClient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClienteController extends Controller
{
    public function index(Request $request)
    {
        $clientes = BarberClient::query()
            ->when($request->q, fn ($q, $value) => $q->where('nome', 'like', "%{$value}%")
                ->orWhere('telefone', 'like', "%{$value}%")
                ->orWhere('email', 'like', "%{$value}%"))
            ->orderBy('nome')
            ->get();

        return Inertia::render('clientes/index', ['clientes' => $clientes, 'filters' => $request->only('q')]);
    }

    public function store(Request $request)
    {
        BarberClient::create($request->validate([
            'nome' => ['required', 'string', 'max:255'],
            'telefone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255', 'unique:clientes,email'],
            'data_nascimento' => ['nullable', 'date'],
            'observacoes' => ['nullable', 'string'],
        ]));
        return redirect()->route('clientes.index')->with('success', 'Cliente cadastrado com sucesso.');
    }

    public function update(Request $request, BarberClient $cliente)
    {
        $cliente->update($request->validate([
            'nome' => ['required', 'string', 'max:255'],
            'telefone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255', 'unique:clientes,email,'. $cliente->id],
            'data_nascimento' => ['nullable', 'date'],
            'observacoes' => ['nullable', 'string'],
        ]));
        return redirect()->route('clientes.index')->with('success', 'Cliente atualizado com sucesso.');
    }

    public function destroy(BarberClient $cliente)
    {
        $cliente->delete();
        return redirect()->route('clientes.index')->with('success', 'Cliente excluído com sucesso.');
    }
}
