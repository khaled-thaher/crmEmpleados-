import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Empleado } from '../interfaces/empleado.interface';

@Injectable({
  providedIn: 'root'
})
export class EmpleadosService {
  //para hacer una petición al servicio necesitamos url/endpoint y httpClient (provideHttpClient app.config)
  private url: string = 'https://crm-empleados.onrender.com/api/empleados'
  httpClient = inject(HttpClient);

  getAll() {
    return lastValueFrom(
      this.httpClient.get<Empleado[]>(this.url)
    )
  }

  remove(id: string) {
    return lastValueFrom(
      this.httpClient.delete<Empleado>(`${this.url}/${id}`)
    )
  }

  getById(id: string) {
    return lastValueFrom(
      this.httpClient.get<Empleado>(`${this.url}/${id}`)
    )
  }

  insert(empleado: Empleado) {
    return lastValueFrom(
      this.httpClient.post<Empleado>(this.url, empleado)
    )
  }

  update(empleado: Empleado) {
    let { _id, ...restoempleado } = empleado
    return lastValueFrom(
      this.httpClient.put<Empleado>(`${this.url}/${_id}`, restoempleado)
    )
  }

  /**
   * funcion interceptora
   */
  // esto es un opcion si cada servicio tiene un codigo de autorizacion distinto.

  /* getAuth() {
    return {
      headers: new HttpHeaders({
        authorization: localStorage.getItem('token')!
      })
    }
  }
    */
}
