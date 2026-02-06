<script lang="ts">
    import { outageLog } from "$lib/data/mockData";
    import { History, AlertTriangle, Clock, Activity } from "lucide-svelte";

    const formatDate = (isoStr: string) => {
        return new Date(isoStr).toLocaleString();
    };
</script>

<div class="page-head mb-6">
    <h1>Power Supply & Outage Tracking</h1>
    <p class="text-muted">History and status of grid availability</p>
</div>

<div class="outage-overview stats-grid mb-6">
    <div class="card flex items-center gap-4">
        <div class="icon-box danger"><AlertTriangle size={24} /></div>
        <div>
            <div class="text-muted text-sm">Active Outages</div>
            <div class="stat-val">1</div>
        </div>
    </div>
    <div class="card flex items-center gap-4">
        <div class="icon-box primary"><Activity size={24} /></div>
        <div>
            <div class="text-muted text-sm">Avg. Uptime</div>
            <div class="stat-val">99.2%</div>
        </div>
    </div>
    <div class="card flex items-center gap-4">
        <div class="icon-box secondary"><Clock size={24} /></div>
        <div>
            <div class="text-muted text-sm">MTTR</div>
            <div class="stat-val">45 min</div>
        </div>
    </div>
</div>

<div class="card">
    <div class="flex items-center gap-2 mb-4">
        <History size={20} class="text-primary" />
        <h3 class="m-0">Outage History Log</h3>
    </div>

    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>Department</th>
                    <th>Start Time</th>
                    <th>End Time</th>
                    <th>Duration</th>
                    <th>Reason</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {#each outageLog as log}
                    <tr>
                        <td class="font-bold">{log.areaName}</td>
                        <td>{formatDate(log.startTime)}</td>
                        <td>{log.endTime ? formatDate(log.endTime) : "-"}</td>
                        <td>{log.duration}</td>
                        <td class="text-muted">{log.reason}</td>
                        <td>
                            {#if !log.endTime}
                                <span class="pulse-indicator"></span>
                                <span class="text-danger font-bold">Active</span
                                >
                            {:else}
                                <span class="text-success font-bold"
                                    >Resolved</span
                                >
                            {/if}
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</div>

<style>
    .mb-6 {
        margin-bottom: 2rem;
    }
    .text-sm {
        font-size: 0.875rem;
    }
    .font-bold {
        font-weight: 600;
    }
    .m-0 {
        margin: 0;
    }

    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;
    }

    .icon-box {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .icon-box.danger {
        background: #fee2e2;
        color: var(--danger);
    }
    .icon-box.primary {
        background: #dbeafe;
        color: var(--primary);
    }
    .icon-box.secondary {
        background: #fef9c3;
        color: var(--secondary);
    }

    .stat-val {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--text);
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
        padding: 0.75rem 0.5rem;
        font-size: 0.75rem;
        color: var(--text-muted);
        text-transform: uppercase;
        border-bottom: 1px solid var(--border);
    }

    td {
        padding: 1rem 0.5rem;
        border-bottom: 1px solid var(--border);
        font-size: 0.875rem;
    }

    .text-danger {
        color: var(--danger);
    }
    .text-success {
        color: var(--accent);
    }

    .pulse-indicator {
        display: inline-block;
        width: 8px;
        height: 8px;
        background: var(--danger);
        border-radius: 50%;
        margin-right: 0.5rem;
        animation: pulse 1.5s infinite;
    }

    @keyframes pulse {
        0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7);
        }
        70% {
            transform: scale(1);
            box-shadow: 0 0 0 10px rgba(239, 68, 68, 0);
        }
        100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0);
        }
    }
</style>
