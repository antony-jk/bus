
<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Bus;

class BusController extends Controller
{
    public function index(){ return Bus::all(); }
    public function store(Request $r){
        $data = $r->validate(['reg_no'=>'required|string|unique:buses,reg_no','type'=>'nullable','route'=>'nullable','capacity'=>'nullable|integer','driver'=>'nullable']);
        return Bus::create($data);
    }
    public function show($reg_no){ return Bus::findOrFail($reg_no); }
    public function update(Request $r,$reg_no){ $b=Bus::findOrFail($reg_no); $b->update($r->all()); return $b; }
    public function destroy($reg_no){ Bus::findOrFail($reg_no)->delete(); return response()->noContent(); }
}
