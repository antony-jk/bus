
import React,{useEffect,useState} from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function InspectionForm(){
  const [buses,setBuses]=useState([]);
  const [form,setForm]=useState({bus_reg_no:'',inspection_date:'',remarks:''});
  const nav=useNavigate();
  useEffect(()=>{ api.get('/buses').then(r=>setBuses(r.data)); },[]);
  const save=async e=>{ e.preventDefault(); await api.post('/inspections', form); alert('Saved'); nav('/buses'); };
  return (<form onSubmit={save}>
    <div className="mb-2"><label>Bus</label>
      <select className="form-control" value={form.bus_reg_no} onChange={e=>setForm({...form,bus_reg_no:e.target.value})}>
        <option value="">-- Select Bus --</option>
        {buses.map(b=>(<option key={b.reg_no} value={b.reg_no}>{b.reg_no} - {b.route}</option>))}
      </select>
    </div>
    <div className="mb-2"><label>Date</label><input type="date" className="form-control" value={form.inspection_date} onChange={e=>setForm({...form,inspection_date:e.target.value})} /></div>
    <div className="mb-2"><label>Remarks</label><textarea className="form-control" value={form.remarks} onChange={e=>setForm({...form,remarks:e.target.value})} /></div>
    <button className="btn btn-primary" type="submit">Save</button>
  </form>);
}
