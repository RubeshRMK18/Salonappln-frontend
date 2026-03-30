import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Customer } from "./customer/customer";
import { CustomerService } from "./customer-service/customer-service";
import { Booking } from "./booking/booking";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Customer, CustomerService, Booking, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('salonApplication');
}
