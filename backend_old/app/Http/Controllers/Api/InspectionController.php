
<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Inspection;

class InspectionController extends Controller
{
    public function index(){ return Inspection::with('bus')->get(); }
    public function store(Request $r){
        $data = $r->validate(['bus_reg_no'=>'required|exists:buses,reg_no','inspection_date'=>'required|date','remarks'=>'nullable']);
        return Inspection::create($data);
    }
    public function show($id){ return Inspection::with('bus')->findOrFail($id); }
    public function update(Request $r,$id){ $i=Inspection::findOrFail($id); $i->update($r->all()); return $i; }
    public function destroy($id){ Inspection::findOrFail($id)->delete(); return response()->noContent(); }
}
