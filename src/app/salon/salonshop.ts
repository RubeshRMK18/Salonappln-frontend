import { HttpClient } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Salonmodel } from './salonmodel';

@Injectable({
  providedIn: 'root',
})
export class Salonshop {

  private http = inject(HttpClient)
  private apiurl = "https://localhost:7029/api/Salon"

  GetSalon() : Observable <Salonmodel []> {
    return this.http.get<Salonmodel[]> (this.apiurl);
  }

  AddSalon(Entersalonn : Salonmodel) : Observable<Salonmodel[]> {
    return this.http.post<Salonmodel[]> (this.apiurl , Entersalonn)
  }
}
