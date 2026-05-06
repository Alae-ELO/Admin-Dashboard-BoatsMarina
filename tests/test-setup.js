import { jest } from '@jest/globals';

const mockPrisma = {
  boat: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  booking: {
    findMany: jest.fn(),
  },
};

// Mock Prisma
jest.mock('../src/lib/prisma.js', () => ({
  default: mockPrisma,
}));

// Export for use in tests
export { mockPrisma };

// Clean up after each test
afterEach(() => {
  jest.clearAllMocks();
});