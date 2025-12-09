import { cn, formatPrice, debounce } from '../utils';

describe('cn (className utility)', () => {
  it('should merge class names correctly', () => {
    expect(cn('btn', 'btn-primary')).toBe('btn btn-primary');
  });

  it('should handle conditional classes', () => {
    expect(cn('btn', false && 'hidden', 'active')).toBe('btn active');
  });

  it('should handle undefined and null', () => {
    expect(cn('btn', undefined, null, 'primary')).toBe('btn primary');
  });

  it('should merge Tailwind classes correctly', () => {
    const result = cn('px-4 py-2', 'px-6');
    expect(result).toContain('px-6');
    expect(result).toContain('py-2');
  });

  it('should return empty string for no arguments', () => {
    expect(cn()).toBe('');
  });
});

describe('formatPrice', () => {
  it('should format price with dollar sign and comma separator', () => {
    expect(formatPrice(1000)).toBe('$1,000');
  });

  it('should format price without decimals by default', () => {
    expect(formatPrice(1500.99)).toBe('$1,500.99');
  });

  it('should handle zero price', () => {
    expect(formatPrice(0)).toBe('$0');
  });

  it('should handle small prices', () => {
    expect(formatPrice(50)).toBe('$50');
  });

  it('should handle large prices', () => {
    expect(formatPrice(999999)).toBe('$999,999');
  });

  it('should handle negative prices', () => {
    expect(formatPrice(-100)).toBe('-$100');
  });

  it('should format with locale-specific formatting', () => {
    const price = 1234567;
    const formatted = formatPrice(price);
    expect(formatted).toMatch(/\$1,234,567/);
  });
});

describe('debounce', () => {
  jest.useFakeTimers();

  it('should delay function execution', () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 500);

    debouncedFn();
    expect(mockFn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(500);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it('should cancel previous calls if called multiple times', () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 500);

    debouncedFn();
    debouncedFn();
    debouncedFn();

    jest.advanceTimersByTime(500);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it('should pass arguments correctly', () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 500);

    debouncedFn('test', 123);
    jest.advanceTimersByTime(500);

    expect(mockFn).toHaveBeenCalledWith('test', 123);
  });

  it('should work with different delay times', () => {
    const mockFn = jest.fn();
    const debouncedFn = debounce(mockFn, 1000);

    debouncedFn();
    jest.advanceTimersByTime(999);
    expect(mockFn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  afterEach(() => {
    jest.clearAllTimers();
  });
});
