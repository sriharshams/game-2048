import { renderHook, act } from '@testing-library/react';
import { useScoreHistory } from './useScoreHistory';

describe('useScoreHistory', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with empty entries', () => {
    const { result } = renderHook(() => useScoreHistory());
    expect(result.current.entries).toEqual([]);
  });

  it('should add an entry', () => {
    const { result } = renderHook(() => useScoreHistory());

    act(() => {
      result.current.addEntry(100);
    });

    expect(result.current.entries).toHaveLength(1);
    expect(result.current.entries[0].score).toBe(100);
    expect(result.current.entries[0].id).toBeDefined();
    expect(result.current.entries[0].timestamp).toBeDefined();
  });

  it('should add multiple entries and sort by timestamp descending (newest first)', async () => {
    const { result } = renderHook(() => useScoreHistory());

    act(() => {
      result.current.addEntry(100);
    });

    // Small delay to ensure different timestamps
    await new Promise((resolve) => setTimeout(resolve, 5));

    act(() => {
      result.current.addEntry(200);
    });

    await new Promise((resolve) => setTimeout(resolve, 5));

    act(() => {
      result.current.addEntry(300);
    });

    expect(result.current.entries).toHaveLength(3);
    // Most recent entry should be first
    expect(result.current.entries[0].score).toBe(300);
    expect(result.current.entries[1].score).toBe(200);
    expect(result.current.entries[2].score).toBe(100);
    // Verify timestamps are in descending order
    expect(result.current.entries[0].timestamp).toBeGreaterThanOrEqual(
      result.current.entries[1].timestamp
    );
    expect(result.current.entries[1].timestamp).toBeGreaterThanOrEqual(
      result.current.entries[2].timestamp
    );
  });

  it('should store all entries without limit', () => {
    const { result } = renderHook(() => useScoreHistory());

    act(() => {
      for (let i = 1; i <= 25; i++) {
        result.current.addEntry(i * 10);
      }
    });

    // All 25 entries should be stored (no MAX_ENTRIES limit)
    expect(result.current.entries).toHaveLength(25);
  });

  it('should clear all entries', () => {
    const { result } = renderHook(() => useScoreHistory());

    act(() => {
      result.current.addEntry(100);
      result.current.addEntry(200);
      result.current.addEntry(300);
    });

    expect(result.current.entries).toHaveLength(3);

    act(() => {
      result.current.clearHistory();
    });

    expect(result.current.entries).toEqual([]);
  });

  it('should persist entries to localStorage', () => {
    const { result } = renderHook(() => useScoreHistory());

    act(() => {
      result.current.addEntry(100);
    });

    const stored = localStorage.getItem('scoreHistory');
    expect(stored).toBeDefined();
    const parsed = JSON.parse(stored!);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].score).toBe(100);
  });

  it('should load entries from localStorage', () => {
    const entries = [
      { id: '1', score: 100, timestamp: Date.now() - 2000 },
      { id: '2', score: 200, timestamp: Date.now() - 1000 },
    ];
    localStorage.setItem('scoreHistory', JSON.stringify(entries));

    const { result } = renderHook(() => useScoreHistory());

    expect(result.current.entries).toHaveLength(2);
    // Should still respect chronological order after loading
    expect(result.current.entries[0].score).toBe(100);
    expect(result.current.entries[1].score).toBe(200);
  });

  it('should generate unique IDs for entries', () => {
    const { result } = renderHook(() => useScoreHistory());

    act(() => {
      result.current.addEntry(100);
      result.current.addEntry(100);
      result.current.addEntry(100);
    });

    const ids = result.current.entries.map((entry) => entry.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(3);
  });

  it('should handle clearing and adding new entries', () => {
    const { result } = renderHook(() => useScoreHistory());

    act(() => {
      result.current.addEntry(100);
      result.current.addEntry(200);
    });

    expect(result.current.entries).toHaveLength(2);

    act(() => {
      result.current.clearHistory();
    });

    expect(result.current.entries).toEqual([]);

    act(() => {
      result.current.addEntry(300);
    });

    expect(result.current.entries).toHaveLength(1);
    expect(result.current.entries[0].score).toBe(300);
  });
});
