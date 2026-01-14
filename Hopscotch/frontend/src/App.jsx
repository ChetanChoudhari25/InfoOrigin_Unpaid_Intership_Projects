import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Header from './components/Header';
import Container from './components/Container';
import Footer from './components/Footer';
import { ToastContainer } from 'react-toastify';
import { useState } from 'react';
import StorageSelector from './components/StorageSelector'; // Import the new component

const MainApp = ({ storageType }) => {
  const [showSidebar, setShowSidebar] = useState(true);
  return (
    <>
      <Header storageType={storageType} />
      <Container showSidebar={showSidebar} storageType={storageType} />
      <Footer showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <ToastContainer autoClose={2000} />
    </>
  );
};

const App = () => {
  const [storageType, setStorageType] = useState(null); // 'db', 'json', or null

  const handleSelectStorage = (type) => {
    setStorageType(type);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route 
          path="/*" 
          element={
            storageType ? (
              <MainApp storageType={storageType} />
            ) : (
              <StorageSelector onSelectStorage={handleSelectStorage} />
            )
          } 
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;