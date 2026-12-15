import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {



  // Use inject() to access Angular services inside the function
  //  const authService = inject(AuthService);
  //  const authToken = authService.getToken();

  // Clone the request to add the new header
  const clonedRequest = req.clone({
    //  setHeaders: {
    //    Authorization: `Bearer ${authToken}`
    //  }
    withCredentials: true,
  });

  // Pass the cloned request to the next handler in the chain
  return next(clonedRequest);
};
