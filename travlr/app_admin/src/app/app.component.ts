import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
    Router,
    RouterLink,
    RouterOutlet
} from '@angular/router';

import {
    AuthenticationService
} from './services/authentication.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        RouterOutlet
    ],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {

    title = 'Travlr Getaways Admin';

    constructor(
        public authService: AuthenticationService,
        private router: Router
    ) { }

    public logout(): void {
        this.authService.logout();
        this.router.navigate(['/']);
    }
}