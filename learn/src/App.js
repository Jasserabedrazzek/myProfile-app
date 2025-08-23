// src/App.js
import React from 'react';
import Layout from './components/Layout';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';
import './styles/Animations.css';

function App() {
  return (
    <Layout>
      <About />
      <Skills />
      <Projects />
    </Layout>
  );
}

export default App;