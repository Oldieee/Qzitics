import { Component, OnInit, AfterViewInit } from '@angular/core';
import { PollService, Poll } from '../../services/poll.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import {
  Chart,
  ChartType,
  registerables
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(...registerables, ChartDataLabels);

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {
  polls: Poll[] = [];
  charts: { [key: number]: Chart } = {}; // 📊 păstrăm charturile create

  constructor(private pollService: PollService) {}

  ngOnInit(): void {
    this.pollService.getPolls().subscribe({
      next: (polls) => {
        this.polls = polls.slice(0, 6);
      },
      error: (err) => {
        console.error('Failed to load polls for Home:', err);
      }
    });
  }

  ngAfterViewInit(): void {
    const carousel = document.getElementById('pollCarousel');
    if (carousel) {
      carousel.addEventListener('slid.bs.carousel', (event: any) => {
        const activeIndex = event.to; // Slide activ
        this.createChart(activeIndex);
      });

      // creăm Chart-ul pentru primul slide
      this.createChart(0);
    }
  }

  createChart(index: number) {
    if (this.charts[index]) {
      return; // deja creat, nu mai facem
    }

    const canvas = document.getElementById('chart-' + index) as HTMLCanvasElement;
    if (canvas) {
      const poll = this.polls[index];
      if (poll) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const chart = new Chart(ctx, {
            type: 'pie',
            data: {
              labels: poll.options.map(opt => opt.optionText),
              datasets: [{
                data: poll.options.map(opt => opt.voteCount),
                backgroundColor: [
                  '#A8DADC', '#457B9D', '#F1FAEE', '#FFB5A7', '#CDB4DB', '#E5989B'
                ]
              }]
            },
            options: {
              responsive: true,
              animation: {
                duration: 1000,
                easing: 'easeOutBounce'
              },
              plugins: {
                datalabels: {
                  color: '#000',
                  font: {
                    weight: 'bold',
                    size: 10
                  },
                  formatter: (value: number) => {
                    const totalVotes = poll.options.reduce((sum, opt) => sum + opt.voteCount, 0);
                    const percentage = totalVotes > 0 ? ((value / totalVotes) * 100).toFixed(1) : '0';
                    return `${percentage}%`;
                  }
                },
                legend: {
                  display: false
                },
                tooltip: {
                  enabled: true
                }
              }
            }
          });

          this.charts[index] = chart; // memorăm chart-ul creat
        }
      }
    }
  }
}
