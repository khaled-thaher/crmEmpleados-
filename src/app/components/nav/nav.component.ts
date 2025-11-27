import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  //inyectables, servicios, router, httpClient, activatedRoute
  router = inject(Router);

  logout() {
    //borrar el localstorage el token
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

}
