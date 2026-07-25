import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router'; // 1. Ajoute cet import
import { routes } from './app.routes';           // 2. Importe tes routes
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { jwtInterceptor } from './interceptors/jwt.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), // 3. C'est LA ligne qu'il manquait !
    provideHttpClient(
      withInterceptors([jwtInterceptor])
    )
  ]
};