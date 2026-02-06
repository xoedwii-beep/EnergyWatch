<script lang="ts">
    import {
        FileText,
        Download,
        Filter,
        Search,
        Calendar,
    } from "lucide-svelte";

    const reports = [
        {
            id: "R001",
            name: "Monthly Consumption Summary",
            date: "2026-01-31",
            type: "System",
            format: "PDF",
        },
        {
            id: "R002",
            name: "Area-wise Efficiency Analysis",
            date: "2026-01-31",
            type: "Sustainability",
            format: "Excel",
        },
        {
            id: "R003",
            name: "Peak Load Incident Report",
            date: "2026-02-05",
            type: "Incident",
            format: "PDF",
        },
        {
            id: "R004",
            name: "Grid Stability Forecast Q1",
            date: "2026-01-15",
            type: "Planning",
            format: "PDF",
        },
    ];
</script>

<div class="page-head flex justify-between items-center mb-6">
    <div>
        <h1>Reports & Export</h1>
        <p class="text-muted">Generate and download energy auditing reports</p>
    </div>

    <button class="btn btn-primary flex items-center gap-2">
        <Calendar size={18} />
        Schedule Report
    </button>
</div>

<div class="card mb-6">
    <div class="flex flex-wrap gap-4 items-center justify-between">
        <div class="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search reports..." />
        </div>
        <div class="flex gap-2">
            <button class="btn btn-outline flex items-center gap-2">
                <Filter size={18} />
                Category
            </button>
        </div>
    </div>
</div>

<div class="reports-grid">
    {#each reports as report}
        <div class="card report-card animate-fade">
            <div class="flex items-center gap-3 mb-4">
                <div class="report-icon">
                    <FileText size={24} />
                </div>
                <div>
                    <h4 class="m-0">{report.name}</h4>
                    <span class="report-id">{report.id} • {report.type}</span>
                </div>
            </div>

            <div class="report-details mb-4">
                <div class="detail">
                    <span class="label">Generated on</span>
                    <span class="val">{report.date}</span>
                </div>
                <div class="detail">
                    <span class="label">Format</span>
                    <span class="val">{report.format}</span>
                </div>
            </div>

            <button
                class="btn btn-block btn-outline flex items-center justify-center gap-2"
            >
                <Download size={18} />
                Download
            </button>
        </div>
    {/each}
</div>

<style>
    .mb-6 {
        margin-bottom: 2rem;
    }
    .mb-4 {
        margin-bottom: 1rem;
    }
    .m-0 {
        margin: 0;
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
    }

    .search-box input {
        border: none;
        outline: none;
        background: transparent;
        width: 100%;
        font-family: inherit;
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

    .btn-outline {
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text-muted);
    }

    .btn-outline:hover {
        background: var(--background);
        color: var(--text);
    }

    .btn-block {
        width: 100%;
    }

    .reports-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
    }

    .report-icon {
        width: 48px;
        height: 48px;
        background: #f1f5f9;
        color: var(--primary);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .report-id {
        font-size: 0.75rem;
        color: var(--text-muted);
        font-weight: 500;
    }

    .report-details {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        padding: 1rem;
        background: var(--background);
        border-radius: 0.75rem;
    }

    .detail {
        display: flex;
        justify-content: space-between;
        font-size: 0.8125rem;
    }

    .label {
        color: var(--text-muted);
    }
    .val {
        font-weight: 600;
        color: var(--text);
    }
</style>
