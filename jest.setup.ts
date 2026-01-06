import '@testing-library/jest-dom';

// Mock nanoid module
jest.mock('nanoid', () => ({
  nanoid: jest.fn((length: number = 21) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }),
  customAlphabet: jest.fn((alphabet: string, defaultSize: number) => {
    return (size: number = defaultSize) => {
      let result = '';
      for (let i = 0; i < size; i++) {
        result += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
      }
      return result;
    };
  }),
}));

// Mock uuid module
jest.mock('uuid', () => ({
  v4: jest.fn(() => '550e8400-e29b-41d4-a716-' + Math.random().toString(16).slice(2, 14).padEnd(12, '0')),
}));
