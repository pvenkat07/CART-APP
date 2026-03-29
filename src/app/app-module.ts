import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HomeComponent } from './Home/home.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { InvalidRouteComponent } from './invalid-route.component/invalid-route.component';
import { LoginComponent } from './login/login-component';

@NgModule({
  declarations: [
    App,
    HomeComponent,
    MyProfileComponent,
    InvalidRouteComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
