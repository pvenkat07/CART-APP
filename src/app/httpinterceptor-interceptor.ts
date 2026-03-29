import { HttpInterceptorFn } from '@angular/common/http';

export const httpinterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(req);
  console.log(next);
  return next(req);
};
