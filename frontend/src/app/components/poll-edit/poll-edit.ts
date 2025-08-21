// src/app/components/poll-edit/poll-edit.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PollService, Poll } from '../../services/poll.service';

@Component({
  standalone: true,
  selector: 'app-poll-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './poll-edit.html',
  styleUrls: ['./poll-edit.scss']
})
export class PollEditComponent implements OnInit {
  form!: FormGroup;
  pollId!: number;
  poll?: Poll;
  loading = true;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private pollService: PollService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.pollId = +this.route.snapshot.paramMap.get('id')!;
    this.pollService.getPoll(this.pollId).subscribe({
      next: (poll) => {
        this.poll = poll;
        this.initForm(poll);
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Nu am putut încărca poll-ul.';
        this.loading = false;
      }
    });
  }

  initForm(poll: Poll) {
    this.form = this.fb.group({
      question: [poll.question, Validators.required],
      options: this.fb.array(
        poll.options.map(opt => this.fb.control(opt.optionText, Validators.required))
      )
    });
  }

  get options(): FormArray {
    return this.form.get('options') as FormArray;
  }

  addOption() {
    this.options.push(this.fb.control('', Validators.required));
  }

  removeOption(index: number) {
    if (this.options.length > 2) {
      this.options.removeAt(index);
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const data = {
      question: this.form.value.question,
      options: this.form.value.options.map((optText: string) => ({
        optionText: optText,
        voteCount: 0  // optional, poți păstra voturile dacă vrei, în funcție de backend
      }))
    };

    this.pollService.updatePoll(this.pollId, data).subscribe({
      next: () => {
        this.router.navigate(['/polls', this.pollId]);
      },
      error: (err) => {
        this.errorMessage = 'Eroare la actualizarea poll-ului.';
      }
    });
  }
}
