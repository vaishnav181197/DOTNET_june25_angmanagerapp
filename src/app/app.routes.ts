import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Addmanager } from './addmanager/addmanager';
import { Managerlist } from './managerlist/managerlist';
import { Details } from './details/details';
import { Editmng } from './editmng/editmng';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'list',component:Managerlist},
    {path:'add',component:Addmanager},
    {path:'details',component:Details},
    {path:'edit/:id',component:Editmng},
];
