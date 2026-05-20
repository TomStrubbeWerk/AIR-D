import React, { useMemo, useState } from 'react';
import Result from './Result.jsx';

export const SAVINGS_RATES = [
  { label: '1%', value: '0.01' },
  { label: '2.5%', value: '0.025' },
  { label: '3%', value: '0.03' },
];

const initialValues = {
  startCapital: '5000',
  monthlyDeposit: '150',
  years: '10',
  annualRate: '0.03',
};

export function parseAmount(value) {
  return Number(String(value).replace(',', '.'));
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('nl-BE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function calculateSavings(
  startCapital,
  monthlyDeposit,
  years,
  annualRate = 0.03,
) {
  let balance = startCapital;
  const yearlyEvolution = [];
  const totalMonths = years * 12;
  const monthlyRate = annualRate / 12;

  for (let month = 1; month <= totalMonths; month += 1) {
    balance = balance * (1 + monthlyRate) + monthlyDeposit;

    if (month % 12 === 0) {
      yearlyEvolution.push({
        year: month / 12,
        balance,
      });
    }
  }

  return {
    finalAmount: balance,
    yearlyEvolution,
    totalDeposits: startCapital + monthlyDeposit * totalMonths,
    interestEarned: balance - startCapital - monthlyDeposit * totalMonths,
  };
}

export function validate(values) {
  const startCapital = parseAmount(values.startCapital);
  const monthlyDeposit = parseAmount(values.monthlyDeposit);
  const years = parseInt(values.years, 10);
  const annualRate = parseAmount(values.annualRate);
  const errors = {};

  if (!Number.isFinite(startCapital) || startCapital < 0) {
    errors.startCapital = 'Geef een positief startkapitaal in.';
  }

  if (!Number.isFinite(monthlyDeposit) || monthlyDeposit < 0) {
    errors.monthlyDeposit = 'Geef een positieve maandelijkse inleg in.';
  }

  if (!Number.isInteger(years) || years < 1 || years > 60) {
    errors.years = 'Kies een looptijd tussen 1 en 60 jaar.';
  }

  if (!SAVINGS_RATES.some((rate) => parseAmount(rate.value) === annualRate)) {
    errors.annualRate = 'Kies een geldig spaartarief.';
  }

  return errors;
}

function Simulator() {
  const [values, setValues] = useState(initialValues);

  const errors = useMemo(() => validate(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;

  const result = useMemo(() => {
    if (hasErrors) {
      return null;
    }

    return calculateSavings(
      parseAmount(values.startCapital),
      parseAmount(values.monthlyDeposit),
      parseInt(values.years, 10),
      parseAmount(values.annualRate),
    );
  }, [hasErrors, values]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  }

  return (
    <section className="simulator-grid" aria-label="Spaarsimulator">
      <form className="simulator-panel">
        <div className="form-header">
          <h2>Jouw gegevens</h2>
          <span>
            Rente: {SAVINGS_RATES.find((rate) => rate.value === values.annualRate)?.label}{' '}
            per jaar
          </span>
        </div>

        <fieldset className="rate-field">
          <legend>Spaartarief</legend>
          <div className="rate-options">
            {SAVINGS_RATES.map((rate) => (
              <label key={rate.value} className="rate-option">
                <input
                  type="radio"
                  name="annualRate"
                  value={rate.value}
                  checked={values.annualRate === rate.value}
                  onChange={handleChange}
                />
                <span>{rate.label}</span>
              </label>
            ))}
          </div>
          {errors.annualRate && <small>{errors.annualRate}</small>}
        </fieldset>

        <label className="field">
          <span id="start-capital-label">Startkapitaal</span>
          <div className="input-wrap">
            <span aria-hidden="true">{'\u20ac'}</span>
            <input
              aria-labelledby="start-capital-label"
              type="number"
              name="startCapital"
              min="0"
              step="100"
              inputMode="decimal"
              value={values.startCapital}
              onChange={handleChange}
              aria-invalid={Boolean(errors.startCapital)}
              aria-describedby="start-capital-error"
            />
          </div>
          {errors.startCapital && (
            <small id="start-capital-error">{errors.startCapital}</small>
          )}
        </label>

        <label className="field">
          <span id="monthly-deposit-label">Maandelijkse inleg</span>
          <div className="input-wrap">
            <span aria-hidden="true">{'\u20ac'}</span>
            <input
              aria-labelledby="monthly-deposit-label"
              type="number"
              name="monthlyDeposit"
              min="0"
              step="25"
              inputMode="decimal"
              value={values.monthlyDeposit}
              onChange={handleChange}
              aria-invalid={Boolean(errors.monthlyDeposit)}
              aria-describedby="monthly-deposit-error"
            />
          </div>
          {errors.monthlyDeposit && (
            <small id="monthly-deposit-error">{errors.monthlyDeposit}</small>
          )}
        </label>

        <label className="field">
          <span id="years-label">Looptijd</span>
          <div className="input-wrap input-wrap--years">
            <input
              aria-labelledby="years-label"
              type="number"
              name="years"
              min="1"
              max="60"
              step="1"
              inputMode="numeric"
              value={values.years}
              onChange={handleChange}
              aria-invalid={Boolean(errors.years)}
              aria-describedby="years-error"
            />
            <span>jaar</span>
          </div>
          {errors.years && <small id="years-error">{errors.years}</small>}
        </label>
      </form>

      <Result
        result={result}
        formatCurrency={formatCurrency}
        isInvalid={hasErrors}
      />
    </section>
  );
}

export default Simulator;
