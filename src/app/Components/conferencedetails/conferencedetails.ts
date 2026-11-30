import { Component, input } from '@angular/core';
import { Conference } from '../../Models/conference';

@Component({
  selector: 'app-conferencedetails',
  imports: [],
  templateUrl: './conferencedetails.html',
  styleUrl: './conferencedetails.css',
})
export class Conferencedetails {

  confdetail= input<Conference>();
}
