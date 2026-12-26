import { Routes } from '@angular/router';

import { Layout } from './layout/layout';
import { Home } from './home/home';
import { Products } from './products/products';
import { Dashboard } from './dashboard/dashboard';
import { Orders } from './orders/orders';
import { Customers } from './customers/customers';
import { Categories } from './categories/categories';
import { Settings } from './settings/settings';
import { DepartmentComponent } from './department/department.component';
import { Brand } from './brand/brand';
import { CustomerRegistration } from './customer-registration/customer-registration';
import { ProductRegisteration } from './product-registeration/product-registeration';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'home',
        component: Home
      },
      {
        path: 'products',
        component: Products
      },
      {
        path: 'productregisteration',
        component: ProductRegisteration
      },
      {
        path: 'orders',
        component: Orders
      },
      {
        path: 'customers',
        component: Customers
      },
      {
        path: 'categories',
        component: Categories
      },
      {
        path: 'settings',
        component: Settings
      },
      {
        path: 'departments',
        component: DepartmentComponent
      },
      {
        path: 'brands',
        component: Brand
      },
      {
        path: 'customerregistration',
        component: CustomerRegistration
      },
    ]
  }
];