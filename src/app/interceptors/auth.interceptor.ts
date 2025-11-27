import { HttpInterceptorFn } from '@angular/common/http';

// para usar este interceptor en las peticiones hay que configurar provideHttpClient dentro del app.config.

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('paso por el interceptor')
  // añadir a la request la cabecera de autorización.

  const cloneRequest = req.clone({
    setHeaders: {
      'Authorization': localStorage.getItem('token') || "",
      'Content-type': 'application/json'
    }
  })

  return next(cloneRequest);
};
