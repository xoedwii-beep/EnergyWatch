<script lang="ts">
    import UsageChart from "$lib/components/UsageChart.svelte";
    import { hourlyStats, areas } from "$lib/data/mockData";
    import { BarChart3, PieChart, Info } from "lucide-svelte";

    const hourlyLabels = hourlyStats.map((s) => s.hour);
    const hourlyData = hourlyStats.map((s) => s.usage);

    // Mock comparison data
    const areaLabels = areas.slice(0, 4).map((a) => a.name);
    const areaData = areas.slice(0, 4).map((a) => a.monthlyUsage);
</script>

<div class="page-head mb-6">
    <h1>Consumption Analytics</h1>
    <p class="text-muted">
        Deep dive into historical trends and area-wise comparisons
    </p>
</div>

<div class="flex flex-col gap-6">
    <div class="card">
        <div class="flex justify-between items-center mb-6">
            <div class="flex items-center gap-2">
                <BarChart3 size={20} class="text-primary" />
                <h3 class="m-0">Detailed Usage Patterns</h3>
            </div>
            <div class="flex gap-2">
                <select class="select-sm">
                    <option>Daily View</option>
                    <option>Weekly View</option>
                </select>
            </div>
        </div>
        <div style="height: 350px;">
            <UsageChart
                id="analytics-usage"
                type="line"
                labels={hourlyLabels}
                data={hourlyData}
                label="Consumption (kWh)"
                color="#0066ff"
            />
        </div>
    </div>

    <div class="analytics-grid">
        <div class="card">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                    <PieChart size={20} class="text-accent" />
                    <h4 class="m-0">Area-wise Distribution</h4>
                </div>
            </div>
            <div style="height: 250px;">
                <UsageChart
                    id="area-comp"
                    type="bar"
                    labels={areaLabels}
                    data={areaData}
                    label="Monthly Usage (kWh)"
                    color="#2dd4bf"
                />
            </div>
        </div>

        <div class="card bg-primary text-white">
            <div class="flex items-start gap-4">
                <div class="info-icon"><Info size={24} /></div>
                <div>
                    <h4 class="m-0 mb-2">Peak Hour Identified</h4>
                    <p class="text-sm opacity-90 mb-4">
                        Historical data shows highest consumption typically
                        occurs between <strong>14:00 - 15:30</strong>.
                    </p>
                    <div class="peak-box">
                        <span class="peak-label">Est. Peak Load</span>
                        <span class="peak-value">510 kW</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    .mb-6 {
        margin-bottom: 2rem;
    }
    .m-0 {
        margin: 0;
    }
    .mb-2 {
        margin-bottom: 0.5rem;
    }
    .mb-4 {
        margin-bottom: 1rem;
    }
    .text-sm {
        font-size: 0.875rem;
    }
    .opacity-90 {
        opacity: 0.9;
    }

    .analytics-grid {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 1.5rem;
    }

    .bg-primary {
        background: var(--primary);
    }

    .info-icon {
        background: rgba(255, 255, 255, 0.2);
        width: 44px;
        height: 44px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .peak-box {
        background: rgba(255, 255, 255, 0.15);
        padding: 1rem;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
    }

    .peak-label {
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        opacity: 0.8;
    }

    .peak-value {
        font-size: 1.5rem;
        font-weight: 800;
    }

    .select-sm {
        padding: 0.4rem 0.75rem;
        border-radius: 0.5rem;
        border: 1px solid var(--border);
        font-family: inherit;
        font-size: 0.875rem;
    }

    @media (max-width: 900px) {
        .analytics-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
