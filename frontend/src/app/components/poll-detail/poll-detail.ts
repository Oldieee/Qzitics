import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PollService, Poll } from '../../services/poll.service';
import { Location } from '@angular/common';
import {
  Chart,
  ChartType,
  registerables
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { Toast } from 'bootstrap'; // 🟢 Importă Bootstrap Toast

Chart.register(...registerables, ChartDataLabels);

@Component({
  standalone: true,
  selector: 'app-poll-detail',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './poll-detail.html',
  styleUrls: ['./poll-detail.scss']
})
export class PollDetailComponent implements OnInit {
  pollId!: number;
  poll?: Poll;
  voteForm: FormGroup;
  chart!: Chart;
  chartType: ChartType = 'pie';
  pollVoted = false;

  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('voteSuccessToast') voteSuccessToast!: ElementRef; // 🟢 ViewChild pentru Toast

  constructor(
    private route: ActivatedRoute,
    private pollService: PollService,
    private fb: FormBuilder,
    private location: Location
  ) {
    this.voteForm = this.fb.group({
      selectedOptionId: [null, Validators.required]
    });
  }

  goBack() {
    this.location.back();
  }

  ngOnInit(): void {
    this.pollId = +this.route.snapshot.paramMap.get('id')!;
    this.pollService.getPoll(this.pollId).subscribe({
      next: (poll) => {
        console.log('✅ Poll Loaded:', poll); // Debug in Console
        this.poll = poll;
      },
      error: (err) => {
        console.error('❌ Failed to load poll:', err);
      }
    });
  }

  submitVote(): void {
    if (this.voteForm.invalid) {
      this.voteForm.markAllAsTouched();
      return;
    }

    const selectedOptionIndex = this.voteForm.value.selectedOptionId;

    this.pollService.vote(this.pollId, selectedOptionIndex).subscribe({
      next: () => {
        this.showVoteSuccessToast(); // 🟢 Înlocuim alert cu toast
        this.pollService.getPoll(this.pollId).subscribe({
          next: (poll) => {
            this.poll = poll;
            this.pollVoted = true;
            setTimeout(() => this.createChart(), 0);
          },
          error: (err) => {
            console.error('Failed to reload poll:', err);
          }
        });
      },
      error: (err) => {
        console.error('Failed to submit vote:', err);
      }
    });
  }

  showVoteSuccessToast() {
    const toastElement = this.voteSuccessToast.nativeElement;
    const toast = new Toast(toastElement);
    toast.show();
  }

  createChart() {
    if (this.chart) {
      this.chart.destroy();
    }

    const labels = this.poll?.options.map(opt => opt.optionText) || [];
    const data = this.poll?.options.map(opt => opt.voteCount) || [];
    const totalVotes = data.reduce((sum, val) => sum + val, 0);

    const pastelColors = [
      '#A8DADC', '#457B9D', '#F1FAEE', '#FFB5A7', '#CDB4DB',
      '#E5989B', '#B5EAD7', '#FFDAC1', '#C7CEEA', '#D5AAFF'
    ];
    const backgroundColors = pastelColors.slice(0, data.length);

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (ctx) {
      this.chart = new Chart(ctx, {
        type: this.chartType,
        data: {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: backgroundColors
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          animation: {
            duration: 1000,
            easing: 'easeInOutCubic'
          },
          plugins: {
            datalabels: {
              color: '#333',
              font: {
                weight: 'bold',
                size: 14
              },
              formatter: (value: number) => {
                const percentage = totalVotes > 0 ? ((value / totalVotes) * 100).toFixed(1) : '0';
                return `${value} voturi (${percentage}%)`;
              }
            },
            legend: {
              display: true,
              position: 'bottom',
              labels: {
                color: '#555',
                font: {
                  size: 14,
                  weight: 500
                },
                padding: 20,
                boxWidth: 20
              }
            },
            tooltip: {
              enabled: true
            }
          }
        }
      });
    } else {
      console.error('No 2D context available for Chart.js!');
    }
  }

  toggleChartType() {
    if (this.chart) {
      (this.chart.config as any).type = this.chartType === 'pie' ? 'bar' : 'pie';
      this.chart.update();
      this.chartType = (this.chart.config as any).type as ChartType;
    }
  }
}
