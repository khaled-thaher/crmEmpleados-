import { Component, inject, Input } from '@angular/core';
import { EmpleadosService } from '../../services/empleados.service';
import { Empleado } from '../../interfaces/empleado.interface';

@Component({
  selector: 'app-vista-empleado',
  imports: [],
  templateUrl: './vista-empleado.component.html',
  styleUrl: './vista-empleado.component.css'
})
export class VistaEmpleadoComponent {
  // para capturar el id de la ruta necesito configurar el app.config el provideRouter con el withComponentInputBinding()
  @Input() idEmpleado: string = "";
  //inyectar el servidor
  empleadosService = inject(EmpleadosService);
  //crear un propiedad para almacenar el empleado
  empleado: Empleado | undefined;


  async ngOnInit() {
    try {
      this.empleado = await this.empleadosService.getById(this.idEmpleado);
    } catch (msg: any) {
      alert(msg.error.error)
    }
  }
}
