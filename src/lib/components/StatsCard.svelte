<script lang="ts">
    import { Zap, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-svelte";

    interface Props {
        title: string;
        value: string | number;
        unit?: string;
        trend?: string;
        trendDirection?: "up" | "down";
        icon: "zap" | "trend" | "alert" | "check";
        variant?: "default" | "primary" | "secondary" | "danger" | "success";
    }

    let {
        title,
        value,
        unit,
        trend,
        trendDirection,
        icon,
        variant = "default",
    }: Props = $props();

    const icons = {
        zap: Zap,
        trend: TrendingUp,
        alert: AlertCircle,
        check: CheckCircle2,
    };

    const iconColors = {
        default: "var(--text-muted)",
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        danger: "var(--danger)",
        success: "var(--accent)",
    };
</script>

<div class="card stat-card animate-fade">
    <div class="flex justify-between items-start">
        <div class="flex flex-col gap-1">
            <span class="text-label">{title}</span>
            <div class="flex items-baseline gap-1">
                <span class="text-value">{value}</span>
                {#if unit}
                    <span class="text-unit">{unit}</span>
                {/if}
            </div>
        </div>
        <div class="icon-container" style="color: {iconColors[variant]}">
            <svelte:component this={icons[icon]} size={24} />
        </div>
    </div>

    {#if trend}
        <div class="trend flex items-center gap-1 {trendDirection}">
            <span class="trend-icon"
                >{trendDirection === "up" ? "↗" : "↘"}</span
            >
            <span>{trend}</span>
        </div>
    {/if}
</div>

<style>
    .stat-card {
        padding: 1.25rem;
        min-width: 200px;
    }

    .text-label {
        font-size: 0.875rem;
        color: var(--text-muted);
        font-weight: 500;
    }

    .text-value {
        font-size: 1.75rem;
        font-weight: 700;
        color: var(--text);
    }

    .text-unit {
        font-size: 0.875rem;
        color: var(--text-muted);
        font-weight: 600;
    }

    .icon-container {
        padding: 0.75rem;
        background: var(--background);
        border-radius: 0.75rem;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .trend {
        margin-top: 1rem;
        font-size: 0.8125rem;
        font-weight: 600;
    }

    .trend.up {
        color: var(--danger);
    }
    .trend.down {
        color: var(--accent);
    }

    .trend-icon {
        font-size: 1rem;
    }
</style>
