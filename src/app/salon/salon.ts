// import { Salonmodel } from './salonmodel';
import { Component, inject, OnInit } from '@angular/core';
import { Saloncombine } from '../customer/saloncombine';
import { Salonshop } from './salonshop';
import { Salonmodel } from './salonmodel';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-salon',
  standalone : true,
  imports: [FormsModule , CommonModule],
  templateUrl: './salon.html',
  styleUrl: './salon.css',
})
export class Salon implements OnInit{

  protected Salondata = inject(Salonshop);

  Salonarr : Salonmodel[] = []
//load again and again
  ngOnInit(): void {
    this.loadsalon();
  }

  loadsalon(){
    this.Salondata.GetSalon().subscribe({
      next : (value) => {
        this.Salonarr = value;
        console.log(value);
      },
      error : (err) => {
        console.log("error Occured here");
      },
    })
  }

//empty the array
      newsalon : Salonmodel = {
  salonId: 0,
  salonName: "",
  city: "",
  country: ""
    }

//adding data again in array
    Createsalon(){
      this.Salondata.AddSalon(this.newsalon).subscribe({
        next : (result) => {
          console.log("Salon Sucessfully added");
          this.loadsalon();
        },
        error(err) {
          console.log("Error occured. Salon Not added Sucessfully ");
        },
      })
    }



}
