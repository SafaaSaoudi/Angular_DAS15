import { Component, inject, input } from '@angular/core';
import { Confservice } from '../../Services/confservice';
import { Conference } from '../../Models/conference';

@Component({
  selector: 'app-inscription',
  imports: [],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {

  confS= inject(Confservice);
  id= input.required<string>();

  conf=()=> this.confS.getConfById(Number(this.id()));
  // à voir 


}
