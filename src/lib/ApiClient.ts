import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
    constructor(private readonly request: APIRequestContext) { }

    async get(url: string, params?: { [key: string]: string | number | boolean }): Promise<APIResponse> {
        return this.request.get(url, { params });
    }

    async post(url: string, data: any): Promise<APIResponse> {
        return this.request.post(url, { data });
    }

    async put(url: string, data: any): Promise<APIResponse> {
        return this.request.put(url, { data });
    }

    async delete(url: string): Promise<APIResponse> {
        return this.request.delete(url);
    }
}
