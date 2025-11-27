import { Component, inject, Input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { EmpleadosService } from '../../services/empleados.service';
import { Router } from '@angular/router';
import { Empleado } from '../../interfaces/empleado.interface';
import Swal from 'sweetalert2'

@Component({
  selector: 'app-form-empleado',
  imports: [ReactiveFormsModule],
  templateUrl: './form-empleado.component.html',
  styleUrl: './form-empleado.component.css'
})
export class FormEmpleadoComponent {
  title: string = 'Registrar Empleado';
  empleadoForm: FormGroup;
  empleadosService = inject(EmpleadosService);
  router = inject(Router);
  @Input() idEmpleado: string = "";

  constructor() {
    this.empleadoForm = new FormGroup({
      nombre: new FormControl("", []),
      apellidos: new FormControl("", []),
      email: new FormControl("", []),
      departamento: new FormControl("", []),
      telefono: new FormControl("", []),
      salario: new FormControl("", []),
    }, [])
  }


  async ngOnInit() {
    //se que estoy cargando actualizar por que recibo el id del empleado
    if (this.idEmpleado) {
      //actualizando
      this.title = 'Actualizar Empleado';
      //para actualizar necesito los datos del empleado
      let empleado: Empleado = await this.empleadosService.getById(this.idEmpleado);
      this.empleadoForm = new FormGroup({
        _id: new FormControl(empleado._id, []),
        nombre: new FormControl(empleado.nombre, []),
        apellidos: new FormControl(empleado.apellidos, []),
        email: new FormControl(empleado.email, []),
        departamento: new FormControl(empleado.departamento, []),
        telefono: new FormControl(empleado.telefono, []),
        salario: new FormControl(empleado.salario, []),
      }, [])

    }
  }

  async getDataForm() {
    let respuesta: any;
    try {
      if (this.empleadoForm.value._id) {
        //actualizar
        respuesta = await this.empleadosService.update(this.empleadoForm.value)
      } else {
        //insertar
        respuesta = await this.empleadosService.insert(this.empleadoForm.value)
      }

      if (respuesta._id) {
        alert('Se ha registrado/actualizado correctamente');
        this.router.navigate(['/dashboard', 'empleados'])
      }
    } catch (msg: any) {
      //mirar estos errores la api me lanza un array de errores
      Swal.fire({
        title: 'Ha ocurrido un error!',
        html: this.pintarErrores(msg.error),
        icon: 'error',
        confirmButtonText: 'ok'
      })
    }
  }

  pintarErrores(arr: any[]) {
    let result = "";
    arr.forEach((error: any) => result += `<p class="fs-6 text-danger">${error.field}: ${error.message}</p>`)
    return result;
  }


}
