
<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(){
        Schema::create('buses', function (Blueprint $table){
            $table->string('reg_no')->primary();
            $table->string('type')->nullable();
            $table->string('route')->nullable();
            $table->integer('capacity')->nullable();
            $table->string('driver')->nullable();
            $table->timestamps();
        });
    }
    public function down(){ Schema::dropIfExists('buses'); }
};
