import React from 'react';

function Result({ result, formatCurrency, isInvalid }) {
  if (isInvalid) {
    return (
      <section className="result-panel result-panel--empty" aria-live="polite">
        <h2>Controleer je invoer</h2>
        <p>Wanneer alle velden correct zijn ingevuld, verschijnt hier je resultaat.</p>
      </section>
    );
  }

  return (
    <section className="result-panel" aria-live="polite">
      <p className="result-label">Geschat eindbedrag</p>
      <strong className="final-amount">
        {formatCurrency(result.finalAmount)}
      </strong>

      <div className="summary-list">
        <div>
          <span>Totale inleg</span>
          <strong>{formatCurrency(result.totalDeposits)}</strong>
        </div>
        <div>
          <span>Rente-opbrengst</span>
          <strong>{formatCurrency(result.interestEarned)}</strong>
        </div>
      </div>

      <div className="evolution">
        <div className="evolution-header">
          <h2>Evolutie per jaar</h2>
          <span>Saldo</span>
        </div>

        <ol>
          {result.yearlyEvolution.map((item) => (
            <li key={item.year}>
              <span>Jaar {item.year}</span>
              <strong>{formatCurrency(item.balance)}</strong>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Result;
