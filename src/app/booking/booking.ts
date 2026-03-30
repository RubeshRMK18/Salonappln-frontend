import { Component, inject } from '@angular/core';
import { Saloncombine } from '../customer/saloncombine';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-booking',
  standalone :  true,
  imports: [CommonModule, RouterLink],
  templateUrl: './booking.html',
  styleUrl: './booking.css',
})
export class Booking {

  protected Bdata = inject(Saloncombine);
}
