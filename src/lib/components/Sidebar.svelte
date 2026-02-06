<script lang="ts">
    import {
        LayoutDashboard,
        Factory,
        BarChart3,
        History,
        ShieldAlert,
        FileText,
        Settings,
        User,
    } from "lucide-svelte";
    import { page } from "$app/state";

    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard, path: "/" },
        { name: "Area Monitor", icon: Factory, path: "/areas" },
        { name: "Analytics", icon: BarChart3, path: "/analytics" },
        { name: "Outages", icon: History, path: "/outages" },
        { name: "Efficiency", icon: ShieldAlert, path: "/efficiency" },
        { name: "Reports", icon: FileText, path: "/reports" },
    ];
</script>

<aside class="sidebar">
    <div class="logo">
        <div class="logo-icon">⚡</div>
        <span class="logo-text">EnergyWatch</span>
    </div>

    <nav class="nav">
        {#each menuItems as item}
            <a
                href={item.path}
                class="nav-item {page.url.pathname === item.path
                    ? 'active'
                    : ''}"
            >
                <svelte:component this={item.icon} size={20} />
                <span>{item.name}</span>
            </a>
        {/each}
    </nav>

    <div class="sidebar-footer">
        <div class="user-profile">
            <div class="avatar"><User size={20} /></div>
            <div class="user-info">
                <span class="username">Admin User</span>
                <span class="role">Utility Head</span>
            </div>
            <Settings size={18} class="settings-icon" />
        </div>
    </div>
</aside>

<style>
    .sidebar {
        width: 260px;
        height: 100vh;
        background: var(--surface);
        border-right: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        position: fixed;
        left: 0;
        top: 0;
        z-index: 100;
    }

    .logo {
        padding: 2rem 1.5rem;
        display: flex;
        items-center: center;
        gap: 0.75rem;
    }

    .logo-icon {
        font-size: 1.5rem;
        background: var(--primary);
        color: white;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
    }

    .logo-text {
        font-size: 1.25rem;
        font-weight: 700;
        letter-spacing: -0.5px;
    }

    .nav {
        flex: 1;
        padding: 0 0.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
    }

    .nav-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        text-decoration: none;
        color: var(--text-muted);
        border-radius: 0.5rem;
        font-weight: 500;
        transition: all 0.2s ease;
    }

    .nav-item:hover {
        background: var(--background);
        color: var(--primary);
    }

    .nav-item.active {
        background: rgba(0, 102, 255, 0.08);
        color: var(--primary);
    }

    .sidebar-footer {
        padding: 1.5rem;
        border-top: 1px solid var(--border);
    }

    .user-profile {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .avatar {
        width: 40px;
        height: 40px;
        background: var(--background);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
    }

    .user-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    .username {
        font-size: 0.875rem;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .role {
        font-size: 0.75rem;
        color: var(--text-muted);
    }

    .settings-icon {
        color: var(--text-muted);
        cursor: pointer;
    }

    @media (max-width: 1024px) {
        .sidebar {
            width: 80px;
        }
        .logo-text,
        .nav-item span,
        .user-info,
        .settings-icon {
            display: none;
        }
        .logo {
            padding: 2rem 1rem;
            justify-content: center;
        }
        .nav-item {
            justify-content: center;
        }
        .sidebar-footer {
            display: flex;
            justify-content: center;
        }
    }
</style>
