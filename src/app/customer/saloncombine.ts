import { Customerinterface } from '../customer';
import { inject, Injectable } from '@angular/core';
import { Service } from '../customer-service/service.model';
import { Bookinginterface } from '../booking';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Salonmodel } from '../salon/salonmodel';

@Injectable({
  providedIn: 'root',
})
export class Saloncombine {

  private http = inject(HttpClient)
  private apiurl = "https://localhost:7029/api/Customer";
  
  // Get Request from Swagger api -> Salon
  getSalons() : Observable<Customerinterface[]> {
    return this.http.get<Customerinterface[]>(this.apiurl);  
  }

  addCustomer(customer: Customerinterface) {
  return this.http.post<Customerinterface>(this.apiurl, customer);
}

  Customerdata : Customerinterface [] = [
  // { id: 'C001', name: 'Rubesh', age: 18, phone: '9876543210', type: 'regular' },
  // { id: 'C002', name: 'Tinu Varun', age: 19, phone: '9123456780', type: 'premium' },
  // { id: 'C003', name: 'Ananya', age: 24, phone: '9345678901', type: 'premium' },
  // { id: 'C004', name: 'Karthik', age: 27, phone: '9988776655', type: 'regular' },
  // { id: 'C005', name: 'Divya', age: 22, phone: '9090909090', type: 'premium' },
];

Salonsdata: Salonmodel[] = [
  { salonId: 1, salonName: 'CheapAndBest', city: 'Chennai', country: 'India' },
  { salonId: 2, salonName: 'Tony And Guy', city: 'Chennai', country: 'India' },
  { salonId: 3, salonName: 'Essentials', city: 'Chennai', country: 'India' },
  { salonId: 4, salonName: 'Green Trends', city: 'Bangalore', country: 'India' },
  { salonId: 5, salonName: 'Naturals', city: 'Hyderabad', country: 'India' },
  { salonId: 6, salonName: 'Jawed Habib', city: 'Mumbai', country: 'India' }

];



  Bookingdata : Bookinginterface[] = [
  // {
  //   bookingID: 'B001',
  //   customer: { id: 'C001', name: 'Rubesh', age: 18, phone: '9876543210', type: 'regular' },
  //   service: { serviceID: 1, serviceName: 'Haircut', price: 500 },
  //   date: '2024-07-01',
  // },
  // {
  //   bookingID: 'B002',
  //   customer: { id: 'C002', name: 'Tinu Varun', age: 19, phone: '9123456780', type: 'premium' },
  //   service: { serviceID: 2, serviceName: 'Facial', price: 1000 },
  //   date: '2024-07-02',
  // },
  // {
  //   bookingID: 'B003',
  //   customer: { id: 'C003', name: 'Ananya', age: 24, phone: '9345678901', type: 'premium' },
  //   service: { serviceID: 5, serviceName: 'Hair Coloring', price: 2500 },
  //   date: '2024-07-03',
  // },
  // {
  //   bookingID: 'B004',
  //   customer: { id: 'C004', name: 'Karthik', age: 27, phone: '9988776655', type: 'regular' },
  //   service: { serviceID: 9, serviceName: 'Manicure', price: 700 },
  //   date: '2024-07-04',
  // },
  // {
  //   bookingID: 'B005',
  //   customer: { id: 'C005', name: 'Divya', age: 22, phone: '9090909090', type: 'premium' },
  //   service: { serviceID: 8, serviceName: 'Bridal Makeup', price: 8000 },
  //   date: '2024-07-05',
  // }
 ];
}
