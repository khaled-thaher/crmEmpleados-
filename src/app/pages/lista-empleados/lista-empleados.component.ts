import { Component, inject } from '@angular/core';
import { EmpleadosService } from '../../services/empleados.service';
import { Empleado } from '../../interfaces/empleado.interface';
import { Result } from '../../interfaces/result.interface';
import { CardComponent } from "../../components/card/card.component";

@Component({
  selector: 'app-lista-empleados',
  imports: [CardComponent],
  templateUrl: './lista-empleados.component.html',
  styleUrl: './lista-empleados.component.css'
})
export class ListaEmpleadosComponent {
  //inyectar el servicio de empleados
  empleadosService = inject(EmpleadosService);
  // array Empleados donde guardas los empleados que me da el servicio.
  arrEmpleados: Empleado[] = [];

  ngOnInit() {
    this.getData()
  }

  async onDelete(event: boolean) {
    this.getData()
  }

  async getData() {
    try {
      this.arrEmpleados = await this.empleadosService.getAll();
      //console.log(this.arrEmpleados);
    } catch (msg: any) {
      alert('Ha ocurrido un error:' + msg.error.error)
    }
  }

}
