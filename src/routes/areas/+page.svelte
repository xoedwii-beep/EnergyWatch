<script lang="ts">
    import { areas } from "$lib/data/mockData";
    import { Search, Filter, ArrowUpDown, MoreHorizontal } from "lucide-svelte";

    let searchQuery = $state("");
    let filteredAreas = $derived(
        areas.filter((a) =>
            a.name.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Normal":
                return "status-success";
            case "High Load":
                return "status-warning";
            case "Outage":
                return "status-danger";
            default:
                return "";
        }
    };
</script>

<div class="page-head flex justify-between items-center mb-6">
    <div>
        <h1>Area Monitoring</h1>
        <p class="text-muted">
            Monitor and compare energy usage across departments
        </p>
    </div>
</div>

<div class="card mb-6">
    <div class="flex flex-wrap gap-4 items-center justify-between">
        <div class="search-box">
            <Search size={18} />
            <input
                type="text"
                placeholder="Search by area or department..."
                bind:value={searchQuery}
            />
        </div>
        <div class="flex gap-2">
            <button class="btn btn-outline flex items-center gap-2">
                <Filter size={18} />
                Filters
            </button>
            <button class="btn btn-outline flex items-center gap-2">
                <ArrowUpDown size={18} />
                Sort
            </button>
        </div>
    </div>
</div>

<div class="card table-card">
    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>Area / Department</th>
                    <th>Peak Load (kW)</th>
                    <th>Daily Usage (kWh)</th>
                    <th>Monthly Usage (kWh)</th>
                    <th>Supply Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {#each filteredAreas as area}
                    <tr>
                        <td>
                            <div class="area-name">{area.name}</div>
                            <div class="area-id">ID: {area.id}</div>
                        </td>
                        <td>
                            <span class="peak-val">{area.peakLoad}</span>
                        </td>
                        <td>{area.dailyUsage.toLocaleString()}</td>
                        <td>{area.monthlyUsage.toLocaleString()}</td>
                        <td>
                            <span
                                class="status-badge {getStatusColor(
                                    area.status,
                                )}"
                            >
                                {area.status}
                            </span>
                        </td>
                        <td>
                            <button class="icon-btn-sm"
                                ><MoreHorizontal size={18} /></button
                            >
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</div>

<style>
    .mb-6 {
        margin-bottom: 1.5rem;
    }

    .search-box {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: var(--background);
        padding: 0.625rem 1rem;
        border-radius: 0.5rem;
        border: 1px solid var(--border);
        min-width: 300px;
        flex: 1;
        max-width: 500px;
    }

    .search-box input {
        border: none;
        outline: none;
        background: transparent;
        width: 100%;
        font-family: inherit;
    }

    .btn-outline {
        border: 1px solid var(--border);
        background: var(--surface);
        padding: 0.625rem 1rem;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        color: var(--text-muted);
        font-weight: 500;
    }

    .table-card {
        padding: 0;
        overflow: hidden;
    }

    .table-container {
        overflow-x: auto;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;
    }

    th {
        background: #f8fafc;
        padding: 1rem 1.5rem;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
        border-bottom: 1px solid var(--border);
    }

    td {
        padding: 1rem 1.5rem;
        border-bottom: 1px solid var(--border);
        font-size: 0.875rem;
    }

    tr:last-child td {
        border-bottom: none;
    }

    .area-name {
        font-weight: 600;
        color: var(--text);
    }

    .area-id {
        font-size: 0.75rem;
        color: var(--text-muted);
    }

    .peak-val {
        font-weight: 700;
        color: var(--primary);
    }

    .status-badge {
        display: inline-flex;
        padding: 0.25rem 0.75rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 600;
    }

    .status-success {
        background: #dcfce7;
        color: #166534;
    }
    .status-warning {
        background: #fef9c3;
        color: #854d0e;
    }
    .status-danger {
        background: #fee2e2;
        color: #991b1b;
    }

    .icon-btn-sm {
        background: transparent;
        color: var(--text-muted);
        width: 32px;
        height: 32px;
        border-radius: 0.375rem;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .icon-btn-sm:hover {
        background: var(--background);
        color: var(--text);
    }
</style>
