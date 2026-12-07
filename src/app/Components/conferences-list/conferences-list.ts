import { Component, inject } from '@angular/core';
import { Conference } from '../../Models/conference';
import { DatePipe, NgClass } from '@angular/common';
import { Conferencedetails } from '../conferencedetails/conferencedetails';
import { Confservice } from '../../Services/confservice';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-conferences-list',
  imports: [DatePipe, NgClass, Conferencedetails, RouterLink, RouterOutlet],
  templateUrl: './conferences-list.html',
  styleUrl: './conferences-list.css',
})
export class ConferencesList {

 conferenceServ = inject(Confservice);

  conferences= this.conferenceServ.conferences;
   
  selectedConf!:Conference;
  today= new Date();
  selectConf(c:Conference){
    this.selectedConf=c;
  }

}
