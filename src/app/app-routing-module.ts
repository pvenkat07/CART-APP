import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Home/home.component';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { InvalidRouteComponent } from './invalid-route.component/invalid-route.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'invalid-route', component: InvalidRouteComponent },
  // Redirect empty path to 'home'
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  // Optional: Wildcard route for 404s (redirects unknown URLs to home)
  { path: '**', redirectTo: '/invalid-route' },
  { path: 'my-profile', component: MyProfileComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
