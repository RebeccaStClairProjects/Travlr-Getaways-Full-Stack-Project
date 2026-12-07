import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
    FormBuilder,
    FormGroup,
    Validators,
    ReactiveFormsModule
} from '@angular/forms';
import { TripDataService } from '../services/trip-data.service';

@Component({
    selector: 'app-edit-trip',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './edit-trip.component.html',
    styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {

    editForm!: FormGroup;
    submitted = false;
    errorMessage = '';
    originalTripCode = '';

    constructor(
        private formBuilder: FormBuilder,
        private router: Router,
        private tripDataService: TripDataService
    ) { }

    ngOnInit(): void {

        const tripCode = localStorage.getItem('tripCode');

        if (!tripCode) {
            this.router.navigate(['/']);
            return;
        }

        this.originalTripCode = tripCode;

        this.editForm = this.formBuilder.group({
            code: ['', Validators.required],
            name: ['', Validators.required],
            length: ['', Validators.required],
            start: ['', Validators.required],
            resort: ['', Validators.required],
            perPerson: ['', Validators.required],
            image: ['', Validators.required],
            description: ['', Validators.required]
        });

        this.tripDataService.getTrip(tripCode)
            .subscribe({
                next: (value) => {
                    if (value.length > 0) {
                        const trip = value[0];

                        this.editForm.patchValue({
                            ...trip,
                            start: trip.start.substring(0, 10)
                        });
                    } else {
                        this.errorMessage = 'Trip not found.';
                    }
                },
                error: (error) => {
                    this.errorMessage = 'Unable to retrieve trip.';
                    console.error(error);
                }
            });
    }

    public onSubmit(): void {
        this.submitted = true;
        this.errorMessage = '';

        if (this.editForm.valid) {
            this.tripDataService.updateTrip(
                this.originalTripCode,
                this.editForm.value
            ).subscribe({
                next: (value) => {
                    console.log(value);
                    this.router.navigate(['/']);
                },
                error: (error) => {
                    this.errorMessage = 'Unable to update trip.';
                    console.error(error);
                }
            });
        }
    }

    get f() {
        return this.editForm.controls;
    }
}