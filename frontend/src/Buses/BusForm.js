
import React,{useEffect,useState} from 'react';
import api from '../api';
import { useNavigate, useParams } from 'react-router-dom';

export default function BusForm(){
  const {reg_no}=useParams(); const nav=useNavigate();
  const [form,setForm]=useState({reg_no:'',type:'',route:'',capacity:'',driver:''});
  const isEdit=!!reg_no;
  useEffect(()=>{ if(isEdit){ api.get('/buses/'+encodeURIComponent(reg_no)).then(r=>setForm(r.data)); } },[reg_no]);
  const save=async e=>{ e.preventDefault(); if(isEdit) await api.put('/buses/'+encodeURIComponent(reg_no), form); else await api.post('/buses', form); nav('/buses'); };
  return (<form onSubmit={save}>
    <div className="mb-2"><label>Reg No</label><input required className="form-control" value={form.reg_no} disabled={isEdit} onChange={e=>setForm({...form,reg_no:e.target.value})} /></div>
    <div className="mb-2"><label>Type</label><input className="form-control" value={form.type} onChange={e=>setForm({...form,type:e.target.value})} /></div>
    <div className="mb-2"><label>Route</label><input className="form-control" value={form.route} onChange={e=>setForm({...form,route:e.target.value})} /></div>
    <div className="mb-2"><label>Capacity</label><input type="number" className="form-control" value={form.capacity} onChange={e=>setForm({...form,capacity:e.target.value})} /></div>
    <div className="mb-2"><label>Driver</label><input className="form-control" value={form.driver} onChange={e=>setForm({...form,driver:e.target.value})} /></div>
    <button className="btn btn-primary" type="submit">Save</button>
  </form>);
}
