import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard as InsuranceDashboard } from './features/insurer/dashboard/dashboard';
import { Dashboard as CustomerDashboard } from './features/customers/dashboard/dashboard';
import { Policies as InsurerPolicies } from './features/insurer/policies/policies';
import { Claims as InsurerClaims } from './features/insurer/claims/claims';
import { Claims as CustomerClaims } from './features/customers/claims/claims';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'insurer',
        component: InsuranceDashboard,
        children: [
            {
                path: 'policies',
                component: InsurerPolicies
            },
            {
                path: 'claims',
                component: InsurerClaims
            }
        ]
    },
    {
        path: 'customer',
        component: CustomerDashboard,
        children: [
            {
                path: 'claims',
                component: CustomerClaims
            }
        ]
    }
];
