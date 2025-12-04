import { User } from "./user.types";
import { ApiClient } from '../../lib/ApiClient';
import { APIResponse } from "@playwright/test";


export class UserService {
    constructor(private apiClient: ApiClient) { }

    async createWithList(user: User): Promise<APIResponse> {
        return this.apiClient.post('/user/createWithList', user)
    }

    async getUser(userName: string): Promise<APIResponse> {
        return this.apiClient.get(`/user/${userName}`);
    }

    async updateUser(user: User): Promise<APIResponse> {
        return this.apiClient.put('/user', user);
    }

    async deleteUser(userName: string): Promise<APIResponse> {
        return this.apiClient.delete(`/user/${userName}`);
    }



    async createWithArray(userList: User[]): Promise<APIResponse> {
        return this.apiClient.post('/user/createWithArray', userList);
    }

    async create(user: User): Promise<APIResponse> {
        return this.apiClient.post('/user', user)
    }
}