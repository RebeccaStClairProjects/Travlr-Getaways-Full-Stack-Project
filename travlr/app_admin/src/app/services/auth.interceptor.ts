import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthenticationService } from './authentication.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

    const authService = inject(AuthenticationService);

    if (
        req.url.startsWith('http://localhost:3000/api/') &&
        authService.isLoggedIn()
    ) {
        const token = authService.getToken();

        req = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    return next(req);
};