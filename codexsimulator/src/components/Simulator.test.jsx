import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  calculateSavings,
  formatCurrency,
  parseAmount,
  validate,
} from './Simulator.jsx';
import Simulator from './Simulator.jsx';

function normalizedText(value) {
  return value.replace(/\s/g, ' ');
}

function expectTextContent(text) {
  expect(
    screen.getAllByText((_, element) => {
      return normalizedText(element.textContent ?? '') === normalizedText(text);
    }).length,
  ).toBeGreaterThan(0);
}

describe('spaarsimulator helpers', () => {
  it('berekent maandelijkse samengestelde rente met jaarlijkse evolutie', () => {
    const result = calculateSavings(1000, 100, 1, 0.03);

    expect(result.finalAmount).toBeCloseTo(2247.05, 2);
    expect(result.totalDeposits).toBe(2200);
    expect(result.interestEarned).toBeCloseTo(47.05, 2);
    expect(result.yearlyEvolution).toEqual([
      expect.objectContaining({
        year: 1,
        balance: expect.closeTo(2247.05, 2),
      }),
    ]);
  });

  it('parseert komma-decimalen en valideert ongeldige invoer', () => {
    expect(parseAmount('1250,50')).toBe(1250.5);

    expect(
      validate({
        startCapital: '-1',
        monthlyDeposit: '100',
        years: '61',
        annualRate: '0.03',
      }),
    ).toEqual({
      startCapital: 'Geef een positief startkapitaal in.',
      years: 'Kies een looptijd tussen 1 en 60 jaar.',
    });
  });
});

describe('Simulator', () => {
  it('toont standaard een eindbedrag en jaarlijkse evolutie', () => {
    const defaultResult = calculateSavings(5000, 150, 10, 0.03);

    render(<Simulator />);

    expect(screen.getByText('Geschat eindbedrag')).toBeInTheDocument();
    expect(screen.getByLabelText('3%')).toBeChecked();
    expectTextContent(formatCurrency(defaultResult.finalAmount));
    expectTextContent('Jaar 10');
  });

  it('werkt resultaat live bij wanneer invoer verandert', async () => {
    const user = userEvent.setup();
    const expectedResult = calculateSavings(1000, 100, 1, 0.03);

    render(<Simulator />);

    await user.clear(screen.getByLabelText('Startkapitaal'));
    await user.type(screen.getByLabelText('Startkapitaal'), '1000');
    await user.clear(screen.getByLabelText('Maandelijkse inleg'));
    await user.type(screen.getByLabelText('Maandelijkse inleg'), '100');
    await user.clear(screen.getByLabelText('Looptijd'));
    await user.type(screen.getByLabelText('Looptijd'), '1');

    expectTextContent(formatCurrency(expectedResult.finalAmount));
    expectTextContent('Jaar 1');
  });

  it('herberekent het resultaat wanneer een ander spaartarief gekozen wordt', async () => {
    const user = userEvent.setup();
    const expectedResult = calculateSavings(5000, 150, 10, 0.01);

    render(<Simulator />);

    await user.click(screen.getByLabelText('1%'));

    expect(screen.getByLabelText('1%')).toBeChecked();
    expectTextContent(formatCurrency(expectedResult.finalAmount));
    expect(screen.getByText('Rente: 1% per jaar')).toBeInTheDocument();
  });

  it('toont validatie en verbergt resultaat bij ongeldige looptijd', async () => {
    const user = userEvent.setup();

    render(<Simulator />);

    await user.clear(screen.getByLabelText('Looptijd'));
    await user.type(screen.getByLabelText('Looptijd'), '0');

    expect(
      screen.getByText('Kies een looptijd tussen 1 en 60 jaar.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Controleer je invoer')).toBeInTheDocument();
  });
});
