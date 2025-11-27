import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UsuariosService } from '../../services/usuarios.service';
import { Router } from '@angular/router';
import { Result } from '../../interfaces/result.interface';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  usuariosService = inject(UsuariosService);
  router = inject(Router);

  constructor() {
    this.loginForm = new FormGroup({
      email: new FormControl("", []),
      password: new FormControl("", []),
    }, [])
  }

  async getDataForm() {
    try {
      let respuesta: Result = await this.usuariosService.login(this.loginForm.value)
      console.log(respuesta)
      if (respuesta.token) {
        // LOCALSTORAGE
        // getItem('nombre') => obtener datos del localStorage
        // setItem('nombre', valor) => guardar datos en localStorage
        // removeItem('nombre') => borrar especificamente del localStorage
        // clear() vacia todo el localStorage
        localStorage.setItem('token', respuesta.token)
        alert(respuesta.success)
        this.router.navigate(['/dashboard'])
      }

    } catch (error: any) {
      alert(error.error.error)
    }
  }

}
