import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
    AuthenticationService
} from '../services/authentication.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {

    email = '';
    password = '';
    message = '';

    constructor(
        private authService: AuthenticationService,
        private router: Router
    ) { }

    public onSubmit(): void {

        this.message = '';

        if (!this.email || !this.password) {
            this.message = 'Email and password are required.';
            return;
        }

        this.authService.login(
            this.email,
            this.password
        ).subscribe({

            next: () => {
                this.router.navigate(['/']);
            },

            error: (error) => {
                this.message =
                    error.error?.message ||
                    'Unable to log in. Please try again.';
            }
        });
    }
}