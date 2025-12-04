import { APIResponse } from '@playwright/test';
import { ApiClient } from '../../lib/ApiClient';

export class AuthService {
    constructor(private apiClient: ApiClient) { }

    async login(userName: string, password: string): Promise<APIResponse> {
        return this.apiClient.get(`/user/login?username=${userName}&password=${password}`);
    }

    async logout(): Promise<APIResponse> {
        return this.apiClient.get(`/user/logout`);
    }
}
