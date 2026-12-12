import {
    Component,
    OnInit,
    Input,
    Output,
    EventEmitter,
    inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Trip } from '../models/trip';

import {
    TripDataService
} from '../services/trip-data.service';

import {
    AuthenticationService
} from '../services/authentication.service';

@Component({
    selector: 'app-trip-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './trip-card.component.html',
    styleUrl: './trip-card.component.css'
})
export class TripCardComponent implements OnInit {

    @Input() trip!: Trip;

    @Output() tripDeleted = new EventEmitter<string>();

    public authService = inject(AuthenticationService);

    constructor(
        private router: Router,
        private tripDataService: TripDataService
    ) { }

    ngOnInit(): void { }

    public editTrip(trip: Trip): void {

        localStorage.setItem('tripCode', trip.code);

        this.router.navigate(['edit-trip']);
    }

    public deleteTrip(trip: Trip): void {

        const confirmed = window.confirm(
            `Are you sure you want to delete ${trip.name}?`
        );

        if (!confirmed) {
            return;
        }

        this.tripDataService.deleteTrip(trip.code)
            .subscribe({

                next: () => {
                    this.tripDeleted.emit(trip.code);
                },

                error: (error) => {
                    console.error(error);
                    alert('Unable to delete trip.');
                }
            });
    }
}