import { Observable } from 'rxjs';
import { AddCustomer } from './../add-customer/add-customer';
import { Component, inject, OnInit } from '@angular/core';
import { Saloncombine } from './saloncombine';
import { RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
import { Customerinterface } from '../customer';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-customer',
  imports: [RouterLink , CommonModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {

  customers: Customerinterface[] = [];

  protected cdata = inject(Saloncombine);
  private cd = inject(ChangeDetectorRef);   // inject 

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.cdata.getSalons().subscribe({
      next: (data) => {
        this.customers = data;
        this.cd.detectChanges();   // Update changes imideately
        console.log("Customers array:", this.customers);
      },
      error: (err) => {
        console.error("API Error:", err);
      }
    });
  }
}
