
<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(){
        Schema::create('inspections', function (Blueprint $table){
            $table->id();
            $table->string('bus_reg_no');
            $table->date('inspection_date');
            $table->text('remarks')->nullable();
            $table->timestamps();
            $table->foreign('bus_reg_no')->references('reg_no')->on('buses')->onDelete('cascade');
        });
    }
    public function down(){ Schema::dropIfExists('inspections'); }
};
