import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Empleado } from '../../interfaces/empleado.interface';
import { EmpleadosService } from '../../services/empleados.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  @Input() miEmpleado: Empleado | undefined;
  empleadosService = inject(EmpleadosService);
  @Output() deleteEmpleadoEmit: EventEmitter<boolean> = new EventEmitter();

  async deleteEmpleado(id: string | undefined) {
    let res = confirm('Deseas borrar el empleado con id' + id);
    if (id && res === true) {
      //llamamos al servicio a la function remove del servicio
      let respuesta: Empleado = await this.empleadosService.remove(id);
      if (respuesta._id) {
        //recargo la pagina para reiniciar el componente.
        //opcion 1: refrescar el interfaz
        //window.location.href = '/dashboard/empleados';
        //opcion 2: Emitir al padre un output y llenar de nuevo el array.
        //this.deleteEmpleadoEmit.emit(true);
        //opcion 3: Simplemente ponemos el objeto @Input en undefined
        this.miEmpleado = undefined
      }
    }
  }
}
