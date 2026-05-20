import React from 'react';
import Header from './components/Header.jsx';
import Simulator from './components/Simulator.jsx';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-content">
        <section className="intro">
          <p className="eyebrow">Keuze uit 1%, 2.5% en 3%</p>
          <h1>Bereken hoe je spaargeld groeit.</h1>
          <p>
            Vul je startkapitaal, maandelijkse inleg, looptijd en spaartarief in.
            De simulator toont meteen het geschatte eindbedrag en de evolutie per
            jaar.
          </p>
        </section>
        <Simulator />
      </main>
    </div>
  );
}

export default App;
