<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('agendamentos')
            ->whereIn('status', ['pendente', 'confirmado'])
            ->update(['status' => 'agendado']);

        Schema::table('agendamentos', function (Blueprint $table) {
            $table->string('status')->default('agendado')->change();
        });
    }

    public function down(): void
    {
        DB::table('agendamentos')
            ->where('status', 'agendado')
            ->update(['status' => 'pendente']);

        Schema::table('agendamentos', function (Blueprint $table) {
            $table->enum('status', ['pendente', 'confirmado', 'concluido', 'cancelado'])->default('pendente')->change();
        });
    }
};
