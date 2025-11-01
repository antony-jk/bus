
<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use App\Models\Bus;

class BusSeeder extends Seeder
{
    public function run(){
        $file = database_path('seeders/data/bus.csv');
        if(!file_exists($file)) return;
        $f = fopen($file,'r');
        $headers = fgetcsv($f);
        while(($row = fgetcsv($f)) !== false){
            $data = array_combine($headers, $row);
            $reg = trim($data['Reg_No'] ?? $data['reg_no'] ?? '');
            if(!$reg) continue;
            Bus::updateOrCreate(['reg_no'=>$reg],[
                'type'=>$data['Type'] ?? $data['type'] ?? null,
                'route'=>$data['Route'] ?? $data['route'] ?? null,
                'capacity'=>isset($data['Capacity'])? intval($data['Capacity']) : null,
                'driver'=>$data['Driver'] ?? $data['driver'] ?? null,
            ]);
        }
        fclose($f);
    }
}
