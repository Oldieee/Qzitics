import { Component, OnInit } from '@angular/core';
import { PollService, Poll } from '../../services/poll.service';
import { CommonModule } from '@angular/common';
import {
  Chart,
  ChartType,
  registerables
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { RouterModule, Router } from '@angular/router';

Chart.register(...registerables, ChartDataLabels);

@Component({
  standalone: true,
  selector: 'app-poll-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './poll-list.html',
  styleUrls: ['./poll-list.scss']
})
export class PollListComponent implements OnInit {
  polls: Poll[] = [];

  constructor(private pollService: PollService, private router: Router) {}

  ngOnInit(): void {
    this.pollService.getPolls().subscribe({
      next: (polls) => {
        this.polls = polls;
        setTimeout(() => this.createCharts(), 0); // după randarea DOM
      },
      error: (err) => {
        console.error('Failed to load polls:', err);
      }
    });
  }

  createCharts() {
    this.polls.forEach((poll, index) => {
      const labels = poll.options.map(opt => opt.optionText);
      const data = poll.options.map(opt => opt.voteCount);
      const totalVotes = data.reduce((sum, val) => sum + val, 0);

      const pastelColors = [
        '#A8DADC', '#457B9D', '#F1FAEE', '#FFB5A7', '#CDB4DB',
        '#E5989B', '#B5EAD7', '#FFDAC1', '#C7CEEA', '#D5AAFF'
      ];
      const backgroundColors = pastelColors.slice(0, data.length);

      const canvas = document.getElementById('chart' + index) as HTMLCanvasElement;
      if (canvas) {
        new Chart(canvas.getContext('2d')!, {
          type: 'pie' as ChartType,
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
                position: 'bottom'
              },
              tooltip: {
                enabled: true
              }
            }
          }
        });
      }
    });
  }

  editPoll(id: number): void {
    this.router.navigate(['/polls', id, 'edit']);
  }

  deletePoll(id: number) {
  if (confirm('Ești sigur că vrei să ștergi acest poll?')) {
    this.pollService.deletePoll(id).subscribe({
      next: () => {
        alert('Poll șters cu succes!');
        this.pollService.getPolls().subscribe({
          next: (polls) => {
            this.polls = polls;
            setTimeout(() => this.createCharts(), 0);
          },
          error: (err) => console.error('Eroare la încărcarea pollurilor:', err)
        });
      },
      error: (err) => {
        console.error('Eroare la ștergere:', err);
        alert('Ștergerea a eșuat.');
      }
    });
    }
  }
}
