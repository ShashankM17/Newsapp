import React from "react-dom";
import {
  BrowserRouter as Router, Routes, Route
} from "react-router-dom";
import NewsList from "./Items/NewsList";
import Navbar from "./Items/Navbar";
import { Component, useState } from "react";
import { Switch } from "react-router-dom"


 function App () {

const [mode, setmode]= useState('light')
  const toggle = () => {
    if (mode === 'light') {
      document.body.style.backgroundColor = '#042743';
      document.body.style.color = 'white';
      setmode('dark')
    }
    else {
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
      setmode('light')
    }
  }

  
  return (
    <Router>
      <div >


        <Navbar mode={mode} style={{position:"sticky"}} mode2={toggle} />

        <Routes>

          <Route path="/general" element={< NewsList key="general" mode={mode} category="" country="us" mode2={toggle} />} />
          <Route path="/business" element={< NewsList key="business" mode={mode} category="business" country="us" mode2={toggle} />} />
          <Route path="/entertainment" element={<NewsList key="entertainment" mode={mode} category="entertainment" country="us" mode2={toggle} />} />
          <Route path="/health" element={<NewsList key="health" mode={mode} category="health" country="us" mode2={toggle} />} />
          <Route path="/science" element={<NewsList key="science" mode={mode} category="science" country="us" mode2={toggle} />} />
          <Route path="/sports" element={<NewsList key="sports" mode={mode} category="sports" country="us" mode2={toggle} />} />
          <Route path="/technology" element={<NewsList key="technology" mode={mode} category="technology" country="us" mode2={toggle} />} />
          <Route path="/general" element={< NewsList key="general" mode={mode} category="general" country="us" mode2={toggle} />} />

        </Routes>
      </div>
    </Router>


    

  

  )}

export default App;


