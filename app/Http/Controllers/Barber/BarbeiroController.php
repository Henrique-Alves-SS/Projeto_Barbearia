<?php

namespace App\Http\Controllers\Barber;

use App\Http\Controllers\Controller;
use App\Models\BarberEmployee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BarbeiroController extends Controller
{
    public function index()
    {
        return Inertia::render('barbeiros/index', [
            'barbeiros' => BarberEmployee::orderBy('nome')->get(),
        ]);
    }

    public function store(Request $request)
    {
        BarberEmployee::create($request->validate([
            'nome' => ['required', 'string', 'max:255'],
            'cargo' => ['nullable', 'string', 'max:255'],
            'telefone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255', 'unique:funcionarios,email'],
            'especialidade' => ['nullable', 'string', 'max:255'],
            'ativo' => ['boolean'],
        ]) + ['cargo' => 'Barbeiro']);
        return redirect()->route('barbeiros.index')->with('success', 'Barbeiro cadastrado com sucesso.');
    }

    public function update(Request $request, BarberEmployee $barbeiro)
    {
        $barbeiro->update($request->validate([
            'nome' => ['required', 'string', 'max:255'],
            'cargo' => ['nullable', 'string', 'max:255'],
            'telefone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:255', 'unique:funcionarios,email,'. $barbeiro->id],
            'especialidade' => ['nullable', 'string', 'max:255'],
            'ativo' => ['boolean'],
        ]));
        return redirect()->route('barbeiros.index')->with('success', 'Barbeiro atualizado com sucesso.');
    }

    public function destroy(BarberEmployee $barbeiro)
    {
        $barbeiro->delete();
        return redirect()->route('barbeiros.index')->with('success', 'Barbeiro excluído com sucesso.');
    }
}
