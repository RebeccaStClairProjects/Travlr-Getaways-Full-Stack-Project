import {
    AuthenticationService
} from '../services/authentication.service';

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data.service';

@Component({
    selector: 'app-trip-listing',
    standalone: true,
    imports: [CommonModule, TripCardComponent],
    templateUrl: './trip-listing.component.html',
    styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {

    trips: Trip[] = [];
    message: string = '';

    constructor(
        private tripDataService: TripDataService,
        private router: Router
    ) { }

    public authService = inject(AuthenticationService);

    private getTrips(): void {
        this.tripDataService.getTrips().subscribe({
            next: (value) => {
                this.trips = value;

                if (value.length > 0) {
                    this.message =
                        'There are ' + value.length + ' trips available.';
                } else {
                    this.message = 'No trips were retrieved.';
                }

                console.log(this.message);
            },
            error: (error) => {
                this.message = 'Unable to retrieve trips.';
                console.error(this.message, error);
            }
        });
    }

    public addTrip(): void {
        this.router.navigate(['add-trip']);
    }

    public removeTrip(tripCode: string): void {
    this.trips = this.trips.filter(
        trip => trip.code !== tripCode
    );

    this.message =
        'There are ' + this.trips.length + ' trips available.';
    }

    ngOnInit(): void {
        this.getTrips();
    }
}