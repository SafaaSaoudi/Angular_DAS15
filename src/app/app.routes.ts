import { Routes } from '@angular/router';
import { Profil } from './Components/profil/profil';
import { Friends } from './Components/friends/friends';
import { ConferencesList } from './Components/conferences-list/conferences-list';
import { Errorpage } from './Components/errorpage/errorpage';
import { Notifications } from './Components/notifications/notifications';
import { Inscription } from './Components/inscription/inscription';

export const routes: Routes = [
{path:'', redirectTo:'confs', pathMatch:'full'},
    {path:'profile', component:Profil},
    {path:'notif',component:Notifications},
    {path:'friends', component:Friends},
    {path:'confs', component:ConferencesList,
        children:[{path:'inscription/:id', component:Inscription},]
    },
    {path:'admin', 
        loadComponent:()=> import('./Components/add-conf/add-conf').then(m=>m.AddConf)},
    {path:'**', component:Errorpage}

];
