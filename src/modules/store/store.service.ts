import { APIResponse } from "@playwright/test";
import { ApiClient } from "../../lib/ApiClient";
import { Order } from "./store.types";

export class StoreService {
    constructor(private apiClient: ApiClient) { }

    async getInventory(): Promise<APIResponse> {
        return this.apiClient.get('/store/inventory');
    }

    async createOrder(order: Order): Promise<APIResponse> {
        return this.apiClient.post('/store/order', order);
    }

    async getOrder(orderId: number): Promise<APIResponse> {
        return this.apiClient.get(`/store/order/${orderId}`);
    }

    async deleteOrder(orderId: number): Promise<APIResponse> {
        return this.apiClient.delete(`/store/order/${orderId}`);
    }
}