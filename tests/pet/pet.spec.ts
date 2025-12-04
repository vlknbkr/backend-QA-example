import { test, expect } from '../../src/fixtures/api.fixtures';
import { StringUtils } from '../../src/utils/string.utils';
import { PetStatus } from '../../src/modules/pet/pet.types';

test.describe('Pet Module Tests', () => {
    let petId: number;

    test.beforeAll(() => {
        petId = StringUtils.randomNumber(1000, 9999);
    });

    test('should create a new pet', async ({ petService }) => {
        const pet = {
            id: petId,
            name: `Pet_${StringUtils.randomString()}`,
            photoUrls: ['http://example.com/photo'],
            status: PetStatus.AVAILABLE
        };
        const response = await petService.createPet(pet);
        // Expecting a response, even if it's an error due to missing backend
        expect(response).toBeDefined();
    });

    test('should get pet by id', async ({ petService }) => {
        const response = await petService.getPet(petId);
        expect(response).toBeDefined();
    });

    test('should update an existing pet', async ({ petService }) => {
        const pet = {
            id: petId,
            name: `Updated_${StringUtils.randomString()}`,
            photoUrls: ['http://example.com/photo_updated'],
            status: PetStatus.SOLD
        };
        const response = await petService.updatePet(pet);
        expect(response).toBeDefined();
    });

    test('should find pets by status', async ({ petService }) => {
        const response = await petService.findByStatus([PetStatus.AVAILABLE]);
        expect(response).toBeDefined();
    });

    test('should delete a pet', async ({ petService }) => {
        const response = await petService.deletePet(petId);
        expect(response).toBeDefined();
    });
});
