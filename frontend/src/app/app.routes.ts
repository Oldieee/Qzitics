// src/app/app.routes.ts
import { Route } from '@angular/router';
import { PollListComponent }           from './components/poll-list/poll-list';
import { PollCreate }         from './components/poll-create/poll-create';
import {  PollDetailComponent }         from './components/poll-detail/poll-detail';
import { LoginComponent }     from './components/login/login';
import { Register }  from './components/register/register';
import { HomeComponent } from './components/home/home.component';
import { PollEditComponent } from './components/poll-edit/poll-edit';
export const routes: Route[] = [
  { path: '',          component: HomeComponent },
  { path: 'polls',     component: PollListComponent },
  { path: 'polls/create', component: PollCreate },
  { path: 'polls/:id', component: PollDetailComponent },
  { path: 'polls/edit/:id', component: PollEditComponent }, 
  { path: 'login',     component: LoginComponent },
  { path: 'register',  component: Register },
  { path: '**',        redirectTo: 'polls' }
];
