<script lang="ts">
    import { recommendations } from "$lib/data/mockData";
    import { Lightbulb, TrendingDown, Target, Zap } from "lucide-svelte";

    const getImpactColor = (impact: string) => {
        switch (impact) {
            case "High":
                return "text-danger";
            case "Medium":
                return "text-secondary";
            case "Low":
                return "text-primary";
            default:
                return "";
        }
    };
</script>

<div class="page-head mb-6">
    <h1>Energy Efficiency Insights</h1>
    <p class="text-muted">Analyze consumption patterns and optimize usage</p>
</div>

<div class="insights-grid">
    <div class="card efficiency-score animate-fade">
        <div class="flex flex-col items-center justify-center p-6">
            <div class="score-circle">
                <span class="score-val">84</span>
                <span class="score-label">Excellent</span>
            </div>
            <h3 class="mt-4">Overall Efficiency</h3>
            <p class="text-muted text-center text-sm">
                Your facility is performing 12% better than the regional
                baseline.
            </p>
        </div>
    </div>

    <div class="flex flex-col gap-6">
        <div class="card flex items-start gap-4 animate-fade">
            <div class="icon-circle primary"><Target size={24} /></div>
            <div>
                <h4 class="m-0">Energy Saving Goal</h4>
                <p class="text-muted text-sm mb-2">
                    Target: 10,000 kWh reduction by end of Q1
                </p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 65%"></div>
                </div>
                <div class="flex justify-between mt-1">
                    <span class="text-xs font-bold">6,500 kWh achieved</span>
                    <span class="text-xs text-muted">65%</span>
                </div>
            </div>
        </div>

        <div class="card flex items-start gap-4 animate-fade">
            <div class="icon-circle secondary"><TrendingDown size={24} /></div>
            <div>
                <h4 class="m-0">Peak Load Forecast</h4>
                <p class="text-muted text-sm">
                    Estimated peak for next 24h: <strong>410 kW</strong> (Normal
                    range)
                </p>
            </div>
        </div>
    </div>
</div>

<h2 class="section-title mt-8 mb-4">Recommendations</h2>
<div class="recommendations-grid">
    {#each recommendations as rec}
        <div class="card recommendation-card animate-fade">
            <div class="flex items-start justify-between mb-3">
                <div class="icon-box-small">
                    <Lightbulb size={20} class="text-secondary" />
                </div>
                <span class="impact-badge {getImpactColor(rec.impact)}"
                    >{rec.impact} Impact</span
                >
            </div>
            <h4 class="mb-2">{rec.title}</h4>
            <p class="text-muted text-sm">{rec.description}</p>
            <button class="btn btn-sm btn-link mt-4">Learn More →</button>
        </div>
    {/each}
</div>

<style>
    .insights-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1.5rem;
    }

    .efficiency-score {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .score-circle {
        width: 140px;
        height: 140px;
        border-radius: 50%;
        border: 10px solid var(--accent);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
    }

    .score-val {
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--text);
    }

    .score-label {
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--accent);
        text-transform: uppercase;
    }

    .icon-circle {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .icon-circle.primary {
        background: #e0f2fe;
        color: var(--primary);
    }
    .icon-circle.secondary {
        background: #fef9c3;
        color: var(--secondary);
    }

    .progress-bar {
        height: 8px;
        background: var(--background);
        border-radius: 4px;
        width: 100%;
        overflow: hidden;
    }

    .progress-fill {
        height: 100%;
        background: var(--primary);
        border-radius: 4px;
    }

    .section-title {
        font-size: 1.25rem;
        font-weight: 700;
    }
    .mt-8 {
        margin-top: 2rem;
    }
    .mb-2 {
        margin-bottom: 0.5rem;
    }
    .mb-3 {
        margin-bottom: 0.75rem;
    }
    .mt-4 {
        margin-top: 1rem;
    }
    .mb-4 {
        margin-bottom: 1rem;
    }
    .text-xs {
        font-size: 0.75rem;
    }
    .text-center {
        text-align: center;
    }

    .recommendations-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
    }

    .icon-box-small {
        width: 36px;
        height: 36px;
        background: #fef9c3;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .impact-badge {
        font-size: 0.75rem;
        font-weight: 700;
    }

    .btn-link {
        background: transparent;
        color: var(--primary);
        font-weight: 600;
        padding: 0;
    }

    .btn-link:hover {
        text-decoration: underline;
    }

    @media (max-width: 768px) {
        .insights-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
