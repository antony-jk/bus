
import React,{useEffect,useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function BusList(){
  const [buses,setBuses]=useState([]);
  const nav=useNavigate();
  const load=async()=>{ const r=await api.get('/buses'); setBuses(r.data); };
  useEffect(()=>{ load(); },[]);
  const remove=async(reg)=>{ if(!window.confirm('Delete '+reg+'?')) return; await api.delete('/buses/'+encodeURIComponent(reg)); load(); };
  return (<div>
    <h3>Buses</h3>
    <button className="btn btn-primary mb-2" onClick={()=>nav('/buses/new')}>Add Bus</button>
    <table className="table table-bordered"><thead><tr><th>Reg No</th><th>Type</th><th>Route</th><th>Capacity</th><th>Driver</th><th>Action</th></tr></thead>
    <tbody>{buses.map(b=>(<tr key={b.reg_no}><td>{b.reg_no}</td><td>{b.type}</td><td>{b.route}</td><td>{b.capacity}</td><td>{b.driver}</td>
    <td><button className="btn btn-sm btn-secondary me-2" onClick={()=>nav('/buses/edit/'+encodeURIComponent(b.reg_no))}>Edit</button>
    <button className="btn btn-sm btn-danger" onClick={()=>remove(b.reg_no)}>Delete</button></td></tr>))}</tbody></table>
  </div>);
}
