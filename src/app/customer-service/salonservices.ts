import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Service } from './service.model';

@Injectable({
  providedIn: 'root',
})
export class Salonservices {
  
  private http = inject(HttpClient);
  private apiurl = "https://localhost:7029/api/Service";

  //get method
  getservices() : Observable<Service[]> 
  {
    return this.http.get<Service[]> (this.apiurl)
  }

  //post
  addservices(enterservices : Service) : Observable< Service[]>
  {
    return this.http.post<Service[]> (this.apiurl , enterservices )
  }


  //  Servicesdata : Service[]  = [
  //   { serviceID: 1, serviceName: 'Haircut', price: 500 },
  //   { serviceID: 2, serviceName: 'Facial', price: 1000 },
  //   { serviceID: 3, serviceName: 'Manicure', price: 700 },
  //   { serviceID: 4, serviceName: 'Pedicure', price: 800 },
  //   { serviceID: 5, serviceName: 'Hair Coloring', price: 2500 },
  //   { serviceID: 6, serviceName: 'Hair Spa', price: 1500 },
  //   { serviceID: 7, serviceName: 'Beard Styling', price: 300 },
  //  ];
}
