// src/app/components/poll-create/poll-create.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  FormArray,
  FormGroup,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import {
  PollService,
  OptionVoteDto,
  CreatePollRequest
} from '../../services/poll.service';

@Component({
  standalone: true,
  selector: 'app-poll-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './poll-create.html',
  styleUrls: ['./poll-create.scss']
})
export class PollCreate implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private pollService: PollService,
    private router: Router
  ) {
    // Initialize the form here—after fb is available
    this.form = this.fb.group({
      question: ['', Validators.required],
      options: this.fb.array(
        [
          this.fb.control('', Validators.required),
          this.fb.control('', Validators.required)
        ]
      )
    });
  }

  ngOnInit() {
    // No additional initialization needed at ngOnInit
  }

  /** A getter for easier access to the FormArray of options */
  get options(): FormArray {
    return this.form.get('options') as FormArray;
  }

  /** Add another option control to the FormArray */
  addOption() {
    this.options.push(this.fb.control('', Validators.required));
  }

  /** Remove one option control from the FormArray (if more than 2 remain) */
  removeOption(index: number) {
    if (this.options.length > 2) {
      this.options.removeAt(index);
    }
  }

  /** Called when the user submits the “Create Poll” form */
  submit() {
    // If the form is invalid, mark everything as touched so errors show
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Extract raw values
    const raw = this.form.value;
    // raw.question has type string | null, but Validators.required guarantees it's non-null
    const questionText = raw.question as string;

    // raw.options is (string | null)[], but Validators.required on each control guarantees non-null
    const optionTexts = raw.options as string[];

    // Build the CreatePollRequest DTO
    const req: CreatePollRequest = {
      question: questionText,
      options: optionTexts.map((text) => ({
        optionText: text,
        voteCount: 0
      })) as OptionVoteDto[]
    };

    // Send it to the service
    this.pollService.createPoll(req).subscribe({
      next: () => {
        // On success, navigate back to the list of polls
        this.router.navigate(['/polls']);
      },
      error: (err) => {
        console.error('Error creating poll:', err);
      }
    });
  }
}
