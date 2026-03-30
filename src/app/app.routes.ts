import { Routes } from '@angular/router';
import { Customer } from './customer/customer';
import { CustomerService } from './customer-service/customer-service';
import { Booking } from './booking/booking';
import { AddCustomer } from './add-customer/add-customer';
import { Salon } from './salon/salon';

export const routes: Routes = [

  {
    path: 'customer',
    component: Customer
  },
  {
    path: 'customer-service',
    component: CustomerService
  },
  {
    path: 'booking',
    component: Booking
  },
  {
    path: 'add-Customer',
    component : AddCustomer
  },
    {
    path: 'salon',
    component : Salon
  }
];
