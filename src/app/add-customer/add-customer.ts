import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { Saloncombine } from '../customer/saloncombine';
import { Customerinterface } from '../customer';

@Component({
  selector: 'app-add-customer',
  standalone : true,
  imports: [FormsModule, RouterLink],
  templateUrl: './add-customer.html',
  styleUrl: './add-customer.css',
})
export class AddCustomer {

  protected Adddata = inject(Saloncombine)

  customer = {
  customerName: "",
  email: "",
  phoneNumber: ""
}
 
AddCustomer() {

  const newCustomer: Customerinterface = {
    customerId: 0,       // backend generates
    salonId: 1,          // give valid salon id
    customerName: this.customer.customerName,
    email: this.customer.email,
    phoneNumber: this.customer.phoneNumber
  };

  this.Adddata.addCustomer(newCustomer).subscribe({
    next: (res) => {
      console.log("Customer added:", res);
    },
    error: (err) => {
      console.error(err);
    }
  });

}

}

