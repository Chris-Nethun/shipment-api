import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Footer from './Components/Footer';
import Header from './Components/Header';
import ListShipmentComponent from './Components/ListShipmentComponent';
import ShipmentFormComponent from './Components/ShipmentFormComponent';

const App: React.FC = () => {
 return (
    <Router>
      <Header />
      <main className="container app-content mt-4 mb-5 pb-5">
        <Routes>
          <Route path="/" element={<ListShipmentComponent />} />
          <Route path="/add-shipment" element={<ShipmentFormComponent />} />
          <Route path="/update-shipment/:id" element={<ShipmentFormComponent />} />
          <Route path="*" element={<h3 className="text-center text-danger">Page not found</h3>} />
        </Routes>
      </main>
      <Footer />
    </Router>
 );
};
export default App;