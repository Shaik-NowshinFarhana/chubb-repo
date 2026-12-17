import { HttpInterceptorFn } from '@angular/common/http';

export const performanceMonitoringInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
