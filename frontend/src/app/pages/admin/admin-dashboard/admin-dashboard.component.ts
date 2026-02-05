import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { ToastrService } from 'ngx-toastr';
import { MatIconModule } from '@angular/material/icon';
// import { BaseChartDirective } from 'ng2-charts';
// import { ChartConfiguration, ChartOptions } from 'chart.js';
// import { NgChartsModule } from 'ng2-charts';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, MatIconModule],
    templateUrl: './admin-dashboard.component.html',
    styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
    private adminService = inject(AdminService);
    private toastr = inject(ToastrService);

    isLoading = true;
    stats: any = {
        overview: {
            total_students: 0,
            total_cvs: 0,
            active_jobs: 0,
            match_rate: 0,
            total_companies: 0
        }
    };

    // Line Chart Data
    public lineChartData: any = {
        labels: [],
        datasets: [
            {
                data: [],
                label: 'Người dùng mới',
                fill: true,
                tension: 0.5,
                borderColor: '#00b14f',
                backgroundColor: 'rgba(0,177,79,0.1)'
            },
            {
                data: [],
                label: 'Tin tuyển dụng',
                fill: true,
                tension: 0.5,
                borderColor: '#ff9800',
                backgroundColor: 'rgba(255,152,0,0.1)'
            }
        ]
    };
    public lineChartOptions: any = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: true, position: 'bottom' }
        },
        scales: {
            y: { beginAtZero: true, grid: { color: '#f0f0f0' } },
            x: { grid: { display: false } }
        }
    };
    public lineChartLegend = true;

    ngOnInit() {
        this.loadStats();
    }

    loadStats() {
        this.isLoading = true;
        this.adminService.getDashboardStats().subscribe({
            next: (res) => {
                if (res.success) {
                    this.stats = res.data;
                    this.updateChart(res.data.chart);
                }
                this.isLoading = false;
            },
            error: (err) => {
                console.error(err);
                this.toastr.error('Không thể tải dữ liệu thống kê');
                this.isLoading = false;
            }
        });
    }

    updateChart(chartData: any) {
        if (!chartData) return;

        this.lineChartData = {
            labels: chartData.labels,
            datasets: [
                {
                    data: chartData.students,
                    label: 'Người dùng mới (Student)',
                    fill: true,
                    tension: 0.4,
                    borderColor: '#00b14f',
                    backgroundColor: 'rgba(0,177,79,0.1)',
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#00b14f',
                    pointHoverBackgroundColor: '#00b14f',
                    pointHoverBorderColor: '#fff'
                },
                {
                    data: chartData.jobs,
                    label: 'Tin tuyển dụng mới',
                    fill: true,
                    tension: 0.4,
                    borderColor: '#4e73df', // Blue
                    backgroundColor: 'rgba(78, 115, 223, 0.1)',
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#4e73df',
                    pointHoverBackgroundColor: '#4e73df',
                    pointHoverBorderColor: '#fff'
                }
            ]
        };
    }
}
