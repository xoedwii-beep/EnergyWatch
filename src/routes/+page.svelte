<script lang="ts">
    import StatsCard from "$lib/components/StatsCard.svelte";
    import UsageChart from "$lib/components/UsageChart.svelte";
    import { hourlyStats, monthlyStats } from "$lib/data/mockData";
    import { Search, Bell, Download } from "lucide-svelte";

    const hourlyLabels = hourlyStats.map((s) => s.hour);
    const hourlyData = hourlyStats.map((s) => s.usage);
    const monthlyLabels = monthlyStats.map((s) => s.month);
    const monthlyData = monthlyStats.map((s) => s.usage);
</script>

<svelte:head>
    <title>EnergyWatch | Dashboard</title>
</svelte:head>

<div class="dashboard-head flex justify-between items-center">
    <div>
        <h1>Dashboard Overview</h1>
        <p class="text-muted">Real-time energy consumption and system status</p>
    </div>

    <div class="actions flex items-center gap-4">
        <div class="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search areas..." />
        </div>
        <button class="icon-btn"><Bell size={20} /></button>
        <button class="btn btn-primary flex items-center gap-2">
            <Download size={18} />
            Export Data
        </button>
    </div>
</div>

<div class="stats-grid">
    <StatsCard
        title="Total Consumption"
        value="14,250"
        unit="kWh"
        trend="8.2% vs last month"
        trendDirection="up"
        icon="zap"
        variant="primary"
    />
    <StatsCard
        title="Peak Load"
        value="385"
        unit="kW"
        trend="2.4% vs yesterday"
        trendDirection="down"
        icon="trend"
        variant="secondary"
    />
    <StatsCard
        title="Power Supply"
        value="98.5"
        unit="%"
        icon="check"
        variant="success"
    />
    <StatsCard
        title="Efficiency Score"
        value="84"
        unit="/100"
        trend="Improved by 4 pts"
        trendDirection="down"
        icon="alert"
        variant="primary"
    />
</div>

<div class="charts-grid">
    <div class="card chart-card">
        <div class="flex justify-between items-center mb-4">
            <div>
                <h3>Daily Energy Trend</h3>
                <span class="text-muted">Hourly consumption (kWh)</span>
            </div>
            <select class="select-sm">
                <option>Today</option>
                <option>Yesterday</option>
            </select>
        </div>
        <UsageChart
            id="daily"
            type="line"
            labels={hourlyLabels}
            data={hourlyData}
            label="Consumption"
            color="#0066ff"
        />
    </div>

    <div class="card chart-card">
        <div class="flex justify-between items-center mb-4">
            <div>
                <h3>Monthly Consumption</h3>
                <span class="text-muted">Usage by month (kWh)</span>
            </div>
            <select class="select-sm">
                <option>Last 6 Months</option>
                <option>Year 2025</option>
            </select>
        </div>
        <UsageChart
            id="monthly"
            type="bar"
            labels={monthlyLabels}
            data={monthlyData}
            label="Consumption"
            color="#2dd4bf"
        />
    </div>
</div>

<style>
    .dashboard-head {
        margin-bottom: 2rem;
    }

    .search-box {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: var(--surface);
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        border: 1px solid var(--border);
        min-width: 250px;
    }

    .search-box input {
        border: none;
        outline: none;
        background: transparent;
        width: 100%;
        font-family: inherit;
    }

    .icon-btn {
        background: var(--surface);
        width: 40px;
        height: 40px;
        border-radius: 0.5rem;
        border: 1px solid var(--border);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
    }

    .btn {
        padding: 0.625rem 1.25rem;
        border-radius: 0.5rem;
        font-weight: 600;
        font-size: 0.875rem;
    }

    .btn-primary {
        background: var(--primary);
        color: white;
    }

    .btn-primary:hover {
        background: var(--primary-hover);
    }

    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1.5rem;
        margin-bottom: 2rem;
    }

    .charts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
        gap: 1.5rem;
    }

    .chart-card {
        padding: 1.5rem;
    }

    .mb-4 {
        margin-bottom: 1rem;
    }

    .select-sm {
        padding: 0.25rem 0.5rem;
        border-radius: 0.375rem;
        border: 1px solid var(--border);
        font-family: inherit;
        font-size: 0.75rem;
        color: var(--text-muted);
    }

    @media (max-width: 768px) {
        .dashboard-head {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
        }
        .actions {
            width: 100%;
            flex-wrap: wrap;
        }
        .search-box {
            flex: 1;
        }
        .charts-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
