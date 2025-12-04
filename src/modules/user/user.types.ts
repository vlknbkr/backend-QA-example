export interface User {
    id: number;
    username: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    phone?: string;
    userStatus?: UserStatus;
}
export enum UserStatus {
    ACTIVE = 1,
    INACTIVE = 0
}

export interface LoginRequest {
    username: string;
    password: string;
}
export interface Logout {

}