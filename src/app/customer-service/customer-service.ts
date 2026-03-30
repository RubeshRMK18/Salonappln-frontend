import { Service } from './service.model';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Saloncombine } from '../customer/saloncombine';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";
import { Salonservices } from './salonservices';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-service',
  standalone : true,
  imports: [CommonModule, RouterLink , FormsModule],
  templateUrl: './customer-service.html',
  styleUrl: './customer-service.css',
})
export class CustomerService implements OnInit{

  Servicearr : Service[] = [] //get 
  protected Sdata = inject(Salonservices);
  protected CD = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadservices();
  }

  loadservices() {
    this.Sdata.getservices().subscribe({
      next : (value) => {
        this.CD.detectChanges();
        this.Servicearr = value
        console.log(value);
        
      },
    })
  }

newservice : Service = {
serviceId : 0,
salonId : 0,
serviceName : "",
price : 0
  }

  Createservices(){
    this.Sdata.addservices(this.newservice).subscribe({
      next : (res) => {
        console.log("Services addeed sucessfully");
        this.loadservices();
      },
    })
  }
  
}
