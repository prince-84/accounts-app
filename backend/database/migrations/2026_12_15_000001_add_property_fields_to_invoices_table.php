<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('invoices', function (Blueprint $table) {
            $table->string('property_name', 255)->nullable()->after('customer_id');
            $table->string('unit_number', 100)->nullable()->after('property_name');
            $table->string('client_trn', 100)->nullable()->after('unit_number');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('invoices', function (Blueprint $table) {
            $table->dropColumn(['property_name', 'unit_number', 'client_trn']);
        });
    }
};
