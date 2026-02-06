<script lang="ts">
    import { onMount } from "svelte";
    import Chart from "chart.js/auto";

    interface Props {
        id: string;
        type: "line" | "bar";
        labels: string[];
        data: number[];
        label: string;
        color?: string;
    }

    let { id, type, labels, data, label, color = "#0066ff" }: Props = $props();
    let chartCanvas: HTMLCanvasElement;
    let chart: Chart;

    onMount(() => {
        const ctx = chartCanvas.getContext("2d");
        if (ctx) {
            chart = new Chart(ctx, {
                type,
                data: {
                    labels,
                    datasets: [
                        {
                            label,
                            data,
                            borderColor: color,
                            backgroundColor:
                                type === "bar" ? color : `${color}20`,
                            fill: type === "line",
                            tension: 0.4,
                            borderWidth: 2,
                            pointRadius: 3,
                            pointBackgroundColor: color,
                        },
                    ],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: "#e2e8f0",
                            },
                            ticks: {
                                font: { family: "Outfit", size: 11 },
                            },
                        },
                        x: {
                            grid: { display: false },
                            ticks: {
                                font: { family: "Outfit", size: 11 },
                            },
                        },
                    },
                },
            });
        }

        return () => {
            if (chart) chart.destroy();
        };
    });
</script>

<div class="chart-container">
    <canvas bind:this={chartCanvas}></canvas>
</div>

<style>
    .chart-container {
        position: relative;
        height: 100%;
        width: 100%;
        min-height: 250px;
    }
</style>
