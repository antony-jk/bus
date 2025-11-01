
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Bus extends Model
{
    protected $table = 'buses';
    protected $primaryKey = 'reg_no';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = ['reg_no','type','route','capacity','driver'];
}
