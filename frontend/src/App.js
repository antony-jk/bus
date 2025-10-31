
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import BusList from './Buses/BusList';
import BusForm from './Buses/BusForm';
import InspectionForm from './Inspections/InspectionForm';

export default function App(){
  return (
    <BrowserRouter>
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-3">
          <Link className="navbar-brand" to="/">Bus Management</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/buses">Buses</Link>
            <Link className="nav-link" to="/inspections/new">Add Inspection</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<BusList/>} />
          <Route path="/buses" element={<BusList/>} />
          <Route path="/buses/new" element={<BusForm/>} />
          <Route path="/buses/edit/:reg_no" element={<BusForm/>} />
          <Route path="/inspections/new" element={<InspectionForm/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
