import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { ScoreHistory } from './ScoreHistory';
import type { ScoreHistoryEntry } from '../../types/game';

describe('ScoreHistory', () => {
  const mockEntries: ScoreHistoryEntry[] = [
    { id: '1', score: 2048, timestamp: Date.now() - 1000 },
    { id: '2', score: 1024, timestamp: Date.now() - 2000 },
    { id: '3', score: 512, timestamp: Date.now() - 3000 },
  ];

  it('should render the sidebar with title', () => {
    render(<ScoreHistory entries={[]} />);
    expect(screen.getByText('Score History')).toBeInTheDocument();
  });

  it('should display empty message when no entries', () => {
    render(<ScoreHistory entries={[]} />);
    expect(
      screen.getByText(/no games played yet. start a new game!/i)
    ).toBeInTheDocument();
  });

  it('should display all entries', () => {
    render(<ScoreHistory entries={mockEntries} />);

    expect(screen.getByText('2048')).toBeInTheDocument();
    expect(screen.getByText('1024')).toBeInTheDocument();
    expect(screen.getByText('512')).toBeInTheDocument();
  });

  it('should display entry numbers', () => {
    render(<ScoreHistory entries={mockEntries} />);

    expect(screen.getByText('#1')).toBeInTheDocument();
    expect(screen.getByText('#2')).toBeInTheDocument();
    expect(screen.getByText('#3')).toBeInTheDocument();
  });

  it('should highlight the highest score', () => {
    render(<ScoreHistory entries={mockEntries} />);

    // The first entry has score 2048 (highest)
    const highScoreEntry = screen.getByTestId('score-entry-1');
    expect(highScoreEntry).toHaveAttribute('data-highest', 'true');
  });

  it('should format dates correctly', () => {
    const timestamp = new Date('2024-01-15T10:30:00').getTime();
    const entries: ScoreHistoryEntry[] = [{ id: '1', score: 100, timestamp }];

    render(<ScoreHistory entries={entries} />);

    expect(screen.getByText(/Jan 15, 2024/)).toBeInTheDocument();
  });

  it('should call onClear when clear button is clicked', () => {
    const mockOnClear = jest.fn();
    render(<ScoreHistory entries={mockEntries} onClear={mockOnClear} />);

    const clearButton = screen.getByRole('button', {
      name: /clear history/i,
    });
    fireEvent.click(clearButton);

    expect(mockOnClear).toHaveBeenCalledTimes(1);
  });

  it('should not display clear button when entries are empty', () => {
    const mockOnClear = jest.fn();
    render(<ScoreHistory entries={[]} onClear={mockOnClear} />);

    expect(
      screen.queryByRole('button', { name: /clear history/i })
    ).not.toBeInTheDocument();
  });

  it('should not display clear button when onClear is not provided', () => {
    render(<ScoreHistory entries={mockEntries} />);

    expect(
      screen.queryByRole('button', { name: /clear history/i })
    ).not.toBeInTheDocument();
  });

  it('should render multiple entries in correct order', () => {
    const entries: ScoreHistoryEntry[] = [
      { id: '1', score: 500, timestamp: Date.now() },
      { id: '2', score: 300, timestamp: Date.now() - 1000 },
      { id: '3', score: 100, timestamp: Date.now() - 2000 },
    ];

    render(<ScoreHistory entries={entries} />);

    const scoreElements = screen.getAllByText(/^\d+$/);
    // First entry should be 500 (most recent)
    expect(scoreElements[0].textContent).toBe('500');
    // Second entry should be 300
    expect(scoreElements[1].textContent).toBe('300');
    // Third entry should be 100
    expect(scoreElements[2].textContent).toBe('100');
  });

  it('should handle single entry correctly', () => {
    const entries: ScoreHistoryEntry[] = [
      { id: '1', score: 1000, timestamp: Date.now() },
    ];

    render(<ScoreHistory entries={entries} />);

    expect(screen.getByText('1000')).toBeInTheDocument();
    expect(screen.getByText('#1')).toBeInTheDocument();
  });

  it('should handle many entries with scrolling', () => {
    const manyEntries: ScoreHistoryEntry[] = Array.from(
      { length: 50 },
      (_, i) => ({
        id: `${i}`,
        score: (i + 1) * 100,
        timestamp: Date.now() - i * 1000,
      })
    );

    render(<ScoreHistory entries={manyEntries} />);

    // Should render all entries (scrollable)
    expect(screen.getByText('#1')).toBeInTheDocument();
    expect(screen.getByText('#50')).toBeInTheDocument();
  });
});
