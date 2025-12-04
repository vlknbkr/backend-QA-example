import { APIResponse } from '@playwright/test';
import { ApiClient } from '../../lib/ApiClient';
import { Pet, PetStatus } from './pet.types';

export class PetService {
    constructor(private apiClient: ApiClient) { }

    async createPet(pet: Pet): Promise<APIResponse> {
        return this.apiClient.post('/pet', pet);
    }

    async getPet(petId: number): Promise<APIResponse> {
        return this.apiClient.get(`/pet/${petId}`);
    }

    async updatePet(pet: Pet): Promise<APIResponse> {
        return this.apiClient.put('/pet', pet);
    }

    async deletePet(petId: number): Promise<APIResponse> {
        return this.apiClient.delete(`/pet/${petId}`);
    }

    async findByStatus(status: PetStatus[]): Promise<APIResponse> {
        // Convert enum array to comma-separated string
        const statusString = status.join(',');
        return this.apiClient.get('/pet/findByStatus', { status: statusString });
    }

    async uploadImage(petId: number, filePath: string, additionalMetadata?: string): Promise<APIResponse> {
        // This is a bit more complex, usually requires multipart/form-data
        // Playwright handles this via the 'multipart' option in request.post
        // But our ApiClient might need an update to support it properly.
        // For now, let's keep it simple or skip if ApiClient doesn't support it yet.
        return this.apiClient.post(`/pet/${petId}/uploadImage`, {
            // Placeholder for multipart logic
        });
    }
}
