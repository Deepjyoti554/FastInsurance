export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    role: 'Insurer' | 'Customer';
    createdAt: Date;
}