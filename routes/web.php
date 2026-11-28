<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoriaController;
use App\Http\Controllers\Barber\ClienteController;
use App\Http\Controllers\Barber\BarbeiroController;
use App\Http\Controllers\Barber\ServicoController;
use App\Http\Controllers\Barber\AgendamentoController;
use App\Models\BarberClient;
use App\Models\BarberEmployee;
use App\Models\BarberService;
use App\Models\BarberAppointment;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return inertia('dashboard', [
            'clientes' => BarberClient::count(),
            'barbeiros' => BarberEmployee::where('ativo', true)->count(),
            'servicos' => BarberService::where('ativo', true)->count(),
            'agendamentosHoje' => BarberAppointment::whereDate('data_agendamento', today())->count(),
            'proximos' => BarberAppointment::with(['client', 'employee', 'service'])
                ->where('status', '!=', 'cancelado')
                ->where('data_agendamento', '>=', now())
                ->orderBy('data_agendamento')
                ->limit(5)
                ->get(),
        ]);
    })->name('dashboard');
    Route::resource('categorias', CategoriaController::class);
    Route::resource('clientes', ClienteController::class)->except(['create', 'show', 'edit']);
    Route::resource('barbeiros', BarbeiroController::class)->except(['create', 'show', 'edit']);
    Route::resource('servicos', ServicoController::class)->except(['create', 'show', 'edit']);
    Route::resource('agendamentos', AgendamentoController::class)->except(['create', 'show', 'edit']);
    Route::patch('agendamentos/{agendamento}/cancelar', [AgendamentoController::class, 'cancelar'])->name('agendamentos.cancelar');
    Route::patch('agendamentos/{agendamento}/remarcar', [AgendamentoController::class, 'remarcar'])->name('agendamentos.remarcar');
    Route::get('backup', function () {
        $database = config('database.connections.sqlite.database');
        if (! is_string($database) || ! file_exists($database)) {
            abort(404, 'Banco de dados não encontrado.');
        }
        return response()->download($database, 'backup-barbearia-'.now()->format('Y-m-d-His').'.sqlite');
    })->name('backup');
});

require __DIR__.'/settings.php';
