import { test as base } from '@playwright/test';
import { ApiClient } from '../lib/ApiClient';
import { AuthService } from '../modules/auth/auth.service';
import { UserService } from '../modules/user/user.service';
import { PetService } from '../modules/pet/pet.service';
import { StoreService } from '../modules/store/store.service';

type ApiFixtures = {
    apiClient: ApiClient;
    authService: AuthService;
    userService: UserService;
    petService: PetService;
    storeService: StoreService;
};

export const test = base.extend<ApiFixtures>({
    apiClient: async ({ request }, use) => {
        const apiClient = new ApiClient(request);
        await use(apiClient);
    },
    authService: async ({ apiClient }, use) => {
        await use(new AuthService(apiClient));
    },
    userService: async ({ apiClient }, use) => {
        await use(new UserService(apiClient));
    },
    petService: async ({ apiClient }, use) => {
        await use(new PetService(apiClient));
    },
    storeService: async ({ apiClient }, use) => {
        await use(new StoreService(apiClient));
    },
});

export { expect } from '@playwright/test';
