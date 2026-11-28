<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BarberAppointment extends Model
{
    use HasFactory;

    protected $table = 'agendamentos';

    protected $fillable = [
        'cliente_id',
        'funcionario_id',
        'servico_id',
        'data_agendamento',
        'status',
        'valor_total',
        'observacoes',
    ];

    protected $casts = [
        'data_agendamento' => 'datetime',
        'valor_total' => 'decimal:2',
    ];

    public function client(): BelongsTo
    {
        return $this->belongsTo(BarberClient::class, 'cliente_id');
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(BarberEmployee::class, 'funcionario_id');
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(BarberService::class, 'servico_id');
    }
}
