## APP CRM Empleados

  - Componentes:
        - Home (page)
        - Login (page)
        - Dashboard (page)
            - FormEmpleado (page)
            - VistaEmpleado (page)
            - Nav (componentes) se carga dentro dashboard
            - CardEmpleado (componentes) se carga dentro dashboard
  - Rutas: Me ayuda a saber que componentes son de tipo PAGES
        - "/" redirect a /home
        - "**" redirect a /login
        - /home => HomeComponent
        - /login => LoginComponent
        - /dashboard => DashboardComponent
            - /dashboard/empleados => ListaEmpleados
            - /dashboard/nuevo => FormEmpleado
            - /dashboard/update/:id => FormEmpleado
            - /dashboard/empleado/:id => VistaEmpleado
    - Servicios
          - usuarios
              - login() logarme en la aplicacion
          - empleados
              - getAll()
              - getById(id)
              - insert(Empleado)
              - update(EmpleadoActualizado)
              - delete(id)
    - Interfaces
          - usuario
          - empleado
    - Ruta de API
        - https://crm-empleados.onrender.com/api/
        - https://crm-empleados.onrender.com/api/empleados
            GET https://crm-empleados.onrender.com/api/empleados (getAll)
            GET https://crm-empleados.onrender.com/api/empleados/id (getById)
            POST https://crm-empleados.onrender.com/api/empleados (insert) manda datos
            PUT  https://crm-empleados.onrender.com/api/empleados/id (update) manda datos
            DELETE  https://crm-empleados.onrender.com/api/empleados/id (delete)
        - https://crm-empleados.onrender.com/api/usuarios
            POST  https://crm-empleados.onrender.com/api/usuarios/login (login)
