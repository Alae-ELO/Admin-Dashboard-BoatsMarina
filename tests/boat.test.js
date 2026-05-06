import {
  getAllBoats,
  getBoatById,
  createBoat,
  updateBoat,
  deleteBoat,
} from '../src/services/boat.service.js';
import { mockPrisma } from './test-setup.js';

describe('Boat Service', () => {
  describe('getAllBoats', () => {
    it('should return all boats when boats exist', async () => {
      const mockBoats = [
        { id: 1, name: 'Boat 1', capacity: 4, price: 100.0 },
        { id: 2, name: 'Boat 2', capacity: 6, price: 150.0 },
      ];
      mockPrisma.boat.findMany.mockResolvedValue(mockBoats);

      const result = await getAllBoats();

      expect(mockPrisma.boat.findMany).toHaveBeenCalledWith({
        orderBy: { id: 'desc' },
      });
      expect(result).toEqual(mockBoats);
    });

    it('should throw error when no boats exist', async () => {
      mockPrisma.boat.findMany.mockResolvedValue(null);

      await expect(getAllBoats()).rejects.toThrow('there are no Boats yet , create one first');
    });

    it('should throw error on database error', async () => {
      const error = new Error('Database connection failed');
      mockPrisma.boat.findMany.mockRejectedValue(error);

      await expect(getAllBoats()).rejects.toThrow('Database connection failed');
    });
  });

  describe('getBoatById', () => {
    it('should return boat when found', async () => {
      const mockBoat = { id: 1, name: 'Boat 1', capacity: 4, price: 100.0 };
      mockPrisma.boat.findUnique.mockResolvedValue(mockBoat);

      const result = await getBoatById(1);

      expect(mockPrisma.boat.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(result).toEqual(mockBoat);
    });

    it('should throw error when boat not found', async () => {
      mockPrisma.boat.findUnique.mockResolvedValue(null);

      await expect(getBoatById(999)).rejects.toThrow('the boat not found');
    });

    it('should parse id to integer', async () => {
      const mockBoat = { id: 1, name: 'Boat 1' };
      mockPrisma.boat.findUnique.mockResolvedValue(mockBoat);

      await getBoatById('1');

      expect(mockPrisma.boat.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });

    it('should throw error on invalid id', async () => {
      mockPrisma.boat.findUnique.mockRejectedValue(new Error('Invalid ID'));

      await expect(getBoatById('invalid')).rejects.toThrow('Invalid ID');
    });
  });

  describe('createBoat', () => {
    const validData = {
      name: 'New Boat',
      capacity: 4,
      description: 'A nice boat',
      dimensions: '10x5',
      imageUrl: 'http://example.com/image.jpg',
      price: 100.0,
    };

    it('should create boat successfully', async () => {
      const mockCreatedBoat = { id: 1, ...validData, isActive: true };
      mockPrisma.boat.create.mockResolvedValue(mockCreatedBoat);

      const result = await createBoat(
        validData.name,
        validData.capacity,
        validData.description,
        validData.dimensions,
        validData.imageUrl,
        validData.price
      );

      expect(mockPrisma.boat.create).toHaveBeenCalledWith({
        data: {
          name: validData.name,
          description: validData.description,
          dimensions: validData.dimensions,
          imageUrl: validData.imageUrl,
          capacity: validData.capacity,
          price: validData.price,
          isActive: true,
        },
      });
      expect(result).toEqual(mockCreatedBoat);
    });

    it('should create boat with minimal data', async () => {
      const minimalData = { name: 'Boat', capacity: 2, price: 50.0 };
      const mockCreatedBoat = { id: 2, ...minimalData, isActive: true };
      mockPrisma.boat.create.mockResolvedValue(mockCreatedBoat);

      const result = await createBoat(
        minimalData.name,
        minimalData.capacity,
        undefined,
        undefined,
        undefined,
        minimalData.price
      );

      expect(mockPrisma.boat.create).toHaveBeenCalledWith({
        data: {
          name: minimalData.name,
          description: null,
          dimensions: null,
          imageUrl: null,
          capacity: minimalData.capacity,
          price: minimalData.price,
          isActive: true,
        },
      });
      expect(result).toEqual(mockCreatedBoat);
    });

    it('should throw error on unique constraint violation', async () => {
      const error = new Error('Unique constraint failed on the fields: (`name`)');
      mockPrisma.boat.create.mockRejectedValue(error);

      await expect(createBoat('Duplicate Name', 4, null, null, null, 100)).rejects.toThrow();
    });

    it('should throw error on invalid data types', async () => {
      const error = new Error('Invalid data type');
      mockPrisma.boat.create.mockRejectedValue(error);

      await expect(createBoat(123, 'invalid', null, null, null, 'price')).rejects.toThrow('Invalid data type');
    });

    it('should throw error on database connection issues', async () => {
      const error = new Error('Connection timeout');
      mockPrisma.boat.create.mockRejectedValue(error);

      await expect(createBoat('Boat', 4, null, null, null, 100)).rejects.toThrow('Connection timeout');
    });
  });

  describe('updateBoat', () => {
    const updateData = {
      name: 'Updated Boat',
      capacity: 6,
      description: 'Updated description',
      dimensions: '12x6',
      imageUrl: 'http://example.com/updated.jpg',
      price: 120.0,
      isActive: false,
    };

    it('should update boat successfully', async () => {
      const mockUpdatedBoat = { id: 1, ...updateData };
      mockPrisma.boat.update.mockResolvedValue(mockUpdatedBoat);

      const result = await updateBoat(
        1,
        updateData.name,
        updateData.capacity,
        updateData.description,
        updateData.dimensions,
        updateData.imageUrl,
        updateData.price,
        updateData.isActive
      );

      expect(mockPrisma.boat.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: {
          name: updateData.name,
          description: updateData.description,
          dimensions: updateData.dimensions,
          imageUrl: updateData.imageUrl,
          capacity: 6,
          price: 120.0,
          isActive: false,
        },
      });
      expect(result).toEqual(mockUpdatedBoat);
    });

    it('should update boat with partial data', async () => {
      const partialData = { name: 'Partial Update', capacity: 5, price: 110.0 };
      const mockUpdatedBoat = { id: 1, ...partialData, isActive: true };
      mockPrisma.boat.update.mockResolvedValue(mockUpdatedBoat);

      const result = await updateBoat(1, partialData.name, partialData.capacity, null, null, null, partialData.price, undefined);

      expect(mockPrisma.boat.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: {
          name: partialData.name,
          description: null,
          dimensions: null,
          imageUrl: null,
          capacity: 5,
          price: 110.0,
          isActive: true,
        },
      });
      expect(result).toEqual(mockUpdatedBoat);
    });

    it('should throw error when boat not found', async () => {
      const error = new Error('Record to update not found');
      mockPrisma.boat.update.mockRejectedValue(error);

      await expect(updateBoat(999, 'Name', 4, null, null, null, 100, true)).rejects.toThrow('Record to update not found');
    });

    it('should throw error on unique constraint violation', async () => {
      const error = new Error('Unique constraint failed on the fields: (`name`)');
      mockPrisma.boat.update.mockRejectedValue(error);

      await expect(updateBoat(1, 'Existing Name', 4, null, null, null, 100, true)).rejects.toThrow();
    });

    it('should parse id, capacity, and price correctly', async () => {
      const mockUpdatedBoat = { id: 1, name: 'Boat', capacity: 4, price: 100.0 };
      mockPrisma.boat.update.mockResolvedValue(mockUpdatedBoat);

      await updateBoat('1', 'Boat', '4', null, null, null, '100.0', 'true');

      expect(mockPrisma.boat.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: {
          name: 'Boat',
          description: null,
          dimensions: null,
          imageUrl: null,
          capacity: 4,
          price: 100.0,
          isActive: true,
        },
      });
    });

    it('should handle invalid capacity parsing', async () => {
      const error = new Error('Invalid capacity');
      mockPrisma.boat.update.mockRejectedValue(error);

      await expect(updateBoat(1, 'Boat', 'invalid', null, null, null, 100, true)).rejects.toThrow('Invalid capacity');
    });

    it('should handle invalid price parsing', async () => {
      const error = new Error('Invalid price');
      mockPrisma.boat.update.mockRejectedValue(error);

      await expect(updateBoat(1, 'Boat', 4, null, null, null, 'invalid', true)).rejects.toThrow('Invalid price');
    });
  });

  describe('deleteBoat', () => {
    it('should delete boat successfully when no bookings exist', async () => {
      const mockDeletedBoat = { id: 1, name: 'Boat to Delete' };
      mockPrisma.booking.findMany.mockResolvedValue([]);
      mockPrisma.boat.delete.mockResolvedValue(mockDeletedBoat);

      const result = await deleteBoat(1);

      expect(mockPrisma.booking.findMany).toHaveBeenCalledWith({
        where: { boatId: 1 },
      });
      expect(mockPrisma.boat.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(result).toEqual(mockDeletedBoat);
    });

    it('should throw error when boat has bookings', async () => {
      const mockBookings = [{ id: 1, boatId: 1 }];
      mockPrisma.booking.findMany.mockResolvedValue(mockBookings);

      await expect(deleteBoat(1)).rejects.toThrow('Boat has bookings and cannot be deleted');
    });

    it('should throw error when boat not found', async () => {
      const error = new Error('Record to delete does not exist');
      mockPrisma.booking.findMany.mockResolvedValue([]);
      mockPrisma.boat.delete.mockRejectedValue(error);

      await expect(deleteBoat(999)).rejects.toThrow('Record to delete does not exist');
    });

    it('should parse id to integer', async () => {
      const mockDeletedBoat = { id: 1, name: 'Boat' };
      mockPrisma.booking.findMany.mockResolvedValue([]);
      mockPrisma.boat.delete.mockResolvedValue(mockDeletedBoat);

      await deleteBoat('1');

      expect(mockPrisma.booking.findMany).toHaveBeenCalledWith({
        where: { boatId: 1 },
      });
      expect(mockPrisma.boat.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });

    it('should handle database errors during booking check', async () => {
      const error = new Error('Database error');
      mockPrisma.booking.findMany.mockRejectedValue(error);

      await expect(deleteBoat(1)).rejects.toThrow('Database error');
    });

    it('should handle database errors during deletion', async () => {
      const error = new Error('Deletion failed');
      mockPrisma.booking.findMany.mockResolvedValue([]);
      mockPrisma.boat.delete.mockRejectedValue(error);

      await expect(deleteBoat(1)).rejects.toThrow('Deletion failed');
    });
  });
});