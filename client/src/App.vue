<template>
  <div
    class="app-shell"
    :class="{ 'is-compact': isCompact, 'drawer-open': isDrawerOpen }"
  >
    <aside id="app-sidebar" class="sidebar" :aria-label="t('nav.mainNavigation')">
      <div class="sidebar-brand">
        <div class="brand-mark" aria-hidden="true">{{ t('nav.companyName').charAt(0) }}</div>
        <div class="brand-text">
          <span class="brand-name">{{ t('nav.companyName') }}</span>
          <span class="brand-subtitle">{{ t('nav.subtitle') }}</span>
        </div>
      </div>

      <!-- Only the nav list scrolls. The aside itself stays overflow: visible so the footer dropdowns are never clipped. -->
      <nav class="sidebar-nav">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :title="t(item.label)"
          :aria-label="t(item.label)"
        >
          <svg class="nav-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path v-for="d in item.icon" :key="d" :d="d" />
          </svg>
          <span class="nav-label">{{ t(item.label) }}</span>
        </router-link>
      </nav>

      <button
        v-if="!isTablet && !isMobile"
        type="button"
        class="collapse-toggle"
        :title="isCollapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')"
        :aria-label="isCollapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')"
        :aria-expanded="!isCollapsed"
        aria-controls="app-sidebar"
        @click="toggleCollapsed"
      >
        <svg class="collapse-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div class="sidebar-footer">
        <ProfileMenu
          @show-profile-details="showProfileDetails = true"
          @show-tasks="showTasks = true"
        />
      </div>
    </aside>

    <div v-if="isDrawerOpen" class="sidebar-backdrop" @click="closeDrawer"></div>

    <div class="content-column">
      <header class="top-bar">
        <button
          type="button"
          class="menu-button"
          :aria-label="t('nav.openMenu')"
          :title="t('nav.openMenu')"
          :aria-expanded="isDrawerOpen"
          aria-controls="app-sidebar"
          @click="openDrawer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <FilterBar />
        <LanguageSwitcher class="top-bar-language" />
      </header>
      <main class="main-content">
        <router-view />
      </main>
    </div>

    <ProfileDetailsModal
      :is-open="showProfileDetails"
      @close="showProfileDetails = false"
    />

    <TasksModal
      :is-open="showTasks"
      :tasks="tasks"
      @close="showTasks = false"
      @add-task="addTask"
      @delete-task="deleteTask"
      @toggle-task="toggleTask"
    />
  </div>
</template>

<script>
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from './api'
import { useAuth } from './composables/useAuth'
import { useI18n } from './composables/useI18n'
import { useSidebar } from './composables/useSidebar'
import FilterBar from './components/FilterBar.vue'
import ProfileMenu from './components/ProfileMenu.vue'
import ProfileDetailsModal from './components/ProfileDetailsModal.vue'
import TasksModal from './components/TasksModal.vue'
import LanguageSwitcher from './components/LanguageSwitcher.vue'

// One entry per router route, keyed by `to`. Icons are 24x24 stroke path data.
const navItems = [
  { to: '/', label: 'nav.overview', icon: ['M3 3h7v7H3z', 'M14 3h7v7h-7z', 'M14 14h7v7h-7z', 'M3 14h7v7H3z'] },
  { to: '/inventory', label: 'nav.inventory', icon: ['M21 8l-9-5-9 5v8l9 5 9-5z', 'M3 8l9 5 9-5', 'M12 13v8'] },
  { to: '/orders', label: 'nav.orders', icon: ['M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z', 'M3 6h18', 'M16 10a4 4 0 01-8 0'] },
  { to: '/spending', label: 'nav.finance', icon: ['M12 1v22', 'M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6'] },
  { to: '/demand', label: 'nav.demandForecast', icon: ['M3 17l6-6 4 4 8-8', 'M14 7h7v7'] },
  { to: '/reports', label: 'nav.reports', icon: ['M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z', 'M14 2v6h6', 'M8 13h8', 'M8 17h5'] }
]

export default {
  name: 'App',
  components: {
    FilterBar,
    ProfileMenu,
    ProfileDetailsModal,
    TasksModal,
    LanguageSwitcher
  },
  setup() {
    const { currentUser } = useAuth()
    const { t } = useI18n()
    const route = useRoute()
    const {
      isCollapsed,
      isTablet,
      isMobile,
      isCompact,
      isDrawerOpen,
      toggleCollapsed,
      openDrawer,
      closeDrawer
    } = useSidebar()
    const showProfileDetails = ref(false)
    const showTasks = ref(false)
    const apiTasks = ref([])

    // Close the mobile drawer after navigating so the new page is visible
    watch(() => route.fullPath, closeDrawer)

    // Merge mock tasks from currentUser with API tasks
    const tasks = computed(() => {
      return [...currentUser.value.tasks, ...apiTasks.value]
    })

    const loadTasks = async () => {
      try {
        apiTasks.value = await api.getTasks()
      } catch (err) {
        console.error('Failed to load tasks:', err)
      }
    }

    const addTask = async (taskData) => {
      try {
        const newTask = await api.createTask(taskData)
        // Add new task to the beginning of the array
        apiTasks.value.unshift(newTask)
      } catch (err) {
        console.error('Failed to add task:', err)
      }
    }

    const deleteTask = async (taskId) => {
      try {
        // Check if it's a mock task (from currentUser)
        const isMockTask = currentUser.value.tasks.some(t => t.id === taskId)

        if (isMockTask) {
          // Remove from mock tasks
          const index = currentUser.value.tasks.findIndex(t => t.id === taskId)
          if (index !== -1) {
            currentUser.value.tasks.splice(index, 1)
          }
        } else {
          // Remove from API tasks
          await api.deleteTask(taskId)
          apiTasks.value = apiTasks.value.filter(t => t.id !== taskId)
        }
      } catch (err) {
        console.error('Failed to delete task:', err)
      }
    }

    const toggleTask = async (taskId) => {
      try {
        // Check if it's a mock task (from currentUser)
        const mockTask = currentUser.value.tasks.find(t => t.id === taskId)

        if (mockTask) {
          // Toggle mock task status
          mockTask.status = mockTask.status === 'pending' ? 'completed' : 'pending'
        } else {
          // Toggle API task
          const updatedTask = await api.toggleTask(taskId)
          const index = apiTasks.value.findIndex(t => t.id === taskId)
          if (index !== -1) {
            apiTasks.value[index] = updatedTask
          }
        }
      } catch (err) {
        console.error('Failed to toggle task:', err)
      }
    }

    onMounted(loadTasks)

    return {
      t,
      navItems,
      isCollapsed,
      isTablet,
      isMobile,
      isCompact,
      isDrawerOpen,
      toggleCollapsed,
      openDrawer,
      closeDrawer,
      showProfileDetails,
      showTasks,
      tasks,
      addTask,
      deleteTask,
      toggleTask
    }
  }
}
</script>

<style>
/* ---------- Design tokens ---------- */
:root {
  /* Spacing (4px based) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;

  /* Neutrals */
  --color-bg: #f8fafc;
  --color-surface: #ffffff;
  --color-border: #e2e8f0;
  --color-border-strong: #cbd5e1;
  --color-text: #0f172a;
  --color-text-secondary: #334155;
  --color-muted: #64748b;
  --color-row-hover: #f8fafc;

  /* Accent and status */
  --color-accent: #2563eb;
  --color-accent-soft: #eff6ff;
  --color-focus-ring: rgba(37, 99, 235, 0.35);
  --color-success: #059669;
  --color-warning: #ea580c;
  --color-danger: #dc2626;
  --color-info: #2563eb;

  /* Sidebar */
  --sidebar-bg: #0f172a;
  --sidebar-text: #cbd5e1;
  --sidebar-text-active: #ffffff;
  --sidebar-hover: rgba(255, 255, 255, 0.06);
  --sidebar-active: rgba(255, 255, 255, 0.12);
  --sidebar-border: rgba(255, 255, 255, 0.08);
  --sidebar-width: 15rem;
  --sidebar-width-collapsed: 4.5rem;

  /* Radii */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.08);
  --shadow-lg: 0 10px 25px rgba(15, 23, 42, 0.15);

  --control-height: 2.25rem;
  --transition-layout: 200ms ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background: var(--color-bg);
  color: var(--color-text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ---------- App shell ---------- */
.app-shell {
  --sidebar-current-width: var(--sidebar-width);
  display: grid;
  /* The grid column follows the sidebar width so the content column resizes with it */
  grid-template-columns: var(--sidebar-current-width) minmax(0, 1fr);
  min-height: 100vh;
  transition: grid-template-columns var(--transition-layout);
}

.app-shell.is-compact {
  --sidebar-current-width: var(--sidebar-width-collapsed);
}

.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--sidebar-bg);
  color: var(--sidebar-text);
  z-index: 200;
  /* Footer dropdowns open upward / outward, so this must not clip: overflow lives on .sidebar-nav */
  overflow: visible;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4);
  height: 4.25rem;
  border-bottom: 1px solid var(--sidebar-border);
  flex-shrink: 0;
}

.brand-mark {
  width: 2.25rem;
  height: 2.25rem;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-accent);
  color: #fff;
  font-weight: 700;
  border-radius: var(--radius-md);
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-name {
  color: var(--sidebar-text-active);
  font-weight: 700;
  font-size: 0.938rem;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-subtitle {
  font-size: 0.75rem;
  color: var(--color-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-nav {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-4) var(--space-3);
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 2.5rem;
  padding: 0 var(--space-3);
  border-radius: var(--radius-md);
  color: var(--sidebar-text);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav-link:hover {
  background: var(--sidebar-hover);
  color: var(--sidebar-text-active);
}

.nav-link.router-link-exact-active {
  background: var(--sidebar-active);
  color: var(--sidebar-text-active);
}

.nav-link:focus-visible,
.collapse-toggle:focus-visible,
.menu-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.nav-icon {
  flex-shrink: 0;
}

.collapse-toggle {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 2.5rem;
  margin: 0 var(--space-3) var(--space-2);
  padding: 0 var(--space-3);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--sidebar-text);
  cursor: pointer;
  flex-shrink: 0;
}

.collapse-toggle:hover {
  background: var(--sidebar-hover);
  color: var(--sidebar-text-active);
}

.collapse-icon {
  transition: transform var(--transition-layout);
}

/* Chevron points right when collapsed */
.is-compact .collapse-icon {
  transform: rotate(180deg);
}

.sidebar-footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3);
  border-top: 1px solid var(--sidebar-border);
  flex-shrink: 0;
}

/* Re-skin the profile widget for the dark sidebar. Selectors are two classes deep to beat their scoped styles. */
.sidebar-footer .profile-button {
  width: 100%;
  padding: 0 var(--space-2);
  background: transparent;
  border-color: var(--sidebar-border);
  color: var(--sidebar-text);
}

.sidebar-footer .profile-button {
  height: 2.75rem;
}

.sidebar-footer .profile-button:hover {
  background: var(--sidebar-hover);
  border-color: var(--sidebar-border);
}

.sidebar-footer .profile-name {
  color: var(--sidebar-text-active);
  flex: 1;
  text-align: left;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar-footer .chevron {
  color: var(--sidebar-text);
}

/* Dropdown direction: open upward (footer sits at the bottom of the viewport) and align to the left edge. */
.sidebar-footer .dropdown-menu {
  top: auto;
  bottom: calc(100% + var(--space-2));
  left: 0;
  right: auto;
  min-width: 14rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.sidebar-footer .profile-menu .dropdown-menu {
  min-width: 17.5rem;
}

/* Chevrons point up because menus open upward (flip when open) */
.sidebar-footer .chevron {
  transform: rotate(180deg);
}

.sidebar-footer .chevron.chevron-open {
  transform: rotate(0deg);
}

/* Compact (icon-only) sidebar: labels hidden but kept accessible through title/aria-label on each link */
.is-compact .brand-text,
.is-compact .nav-label,
.is-compact .sidebar-footer .profile-name,
.is-compact .sidebar-footer .chevron {
  display: none;
}

.is-compact .sidebar-brand {
  justify-content: center;
  padding: var(--space-4) 0;
}

.is-compact .nav-link,
.is-compact .collapse-toggle {
  justify-content: center;
  padding: 0;
}

.is-compact .sidebar-footer .profile-button {
  justify-content: center;
  padding: 0;
}

/* ---------- Content column ---------- */
/* min-width: 0 lets this grid/flex child shrink below its content width so wide tables scroll instead of overflowing the page */
.content-column {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 100vh;
}

.top-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-6);
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}

.top-bar-language {
  flex-shrink: 0;
  margin-left: auto;
}

.top-bar .language-button {
  height: var(--control-height);
  padding: 0 var(--space-3);
}

.menu-button {
  display: none;
  align-items: center;
  justify-content: center;
  width: var(--control-height);
  height: var(--control-height);
  flex-shrink: 0;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  cursor: pointer;
}

.main-content {
  flex: 1;
  min-width: 0;
  padding: var(--space-5) var(--space-6);
}

.sidebar-backdrop {
  display: none;
}

/* ---------- Page header ---------- */
.page-header {
  margin-bottom: var(--space-5);
}

.page-header h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: var(--space-1);
  letter-spacing: -0.025em;
}

.page-header p {
  color: var(--color-muted);
  font-size: 0.938rem;
}

/* ---------- Stat tiles ---------- */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: var(--space-4);
  margin-bottom: var(--space-5);
}

.stat-card {
  background: var(--color-surface);
  padding: var(--space-4) var(--space-5);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.stat-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-md);
}

.stat-label {
  color: var(--color-muted);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-2);
}

.stat-value {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.025em;
}

.stat-card.warning .stat-value {
  color: var(--color-warning);
}

.stat-card.success .stat-value {
  color: var(--color-success);
}

.stat-card.danger .stat-value {
  color: var(--color-danger);
}

.stat-card.info .stat-value {
  color: var(--color-info);
}

/* ---------- Cards ---------- */
.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--space-4);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.card-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.025em;
}

/* ---------- Tables ---------- */
.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: var(--color-bg);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

th {
  text-align: left;
  padding: var(--space-3) var(--space-4);
  font-weight: 600;
  color: var(--color-muted);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

td {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid #f1f5f9;
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

tbody tr {
  transition: background-color 0.15s ease;
}

tbody tr:hover {
  background: var(--color-row-hover);
}

/* ---------- Badges (pills) ---------- */
.badge {
  display: inline-block;
  padding: var(--space-1) var(--space-3);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  white-space: nowrap;
}

.badge.success,
.badge.increasing {
  background: #d1fae5;
  color: #065f46;
}

.badge.warning,
.badge.medium {
  background: #fef3c7;
  color: #92400e;
}

.badge.danger,
.badge.decreasing,
.badge.high {
  background: #fee2e2;
  color: #991b1b;
}

.badge.info,
.badge.low {
  background: #dbeafe;
  color: #1e40af;
}

.badge.stable {
  background: #e0e7ff;
  color: #3730a3;
}

/* ---------- Feedback ---------- */
.loading {
  text-align: center;
  padding: var(--space-7);
  color: var(--color-muted);
  font-size: 0.938rem;
}

.error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  margin: var(--space-4) 0;
  font-size: 0.938rem;
}

/* ---------- Responsive ---------- */
@media (max-width: 1024px) {
  .top-bar {
    padding: var(--space-3) var(--space-5);
  }

  .main-content {
    padding: var(--space-5);
  }
}

/* Off-canvas drawer: sidebar leaves the grid flow and slides in over the content */
@media (max-width: 768px) {
  .app-shell {
    grid-template-columns: minmax(0, 1fr);
  }

  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: min(var(--sidebar-width), 85%);
    transform: translateX(-100%);
    visibility: hidden;
    transition: transform var(--transition-layout), visibility var(--transition-layout);
    z-index: 300;
  }

  .app-shell.drawer-open .sidebar {
    transform: translateX(0);
    visibility: visible;
  }

  .sidebar-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.5);
    z-index: 250;
  }

  .menu-button {
    display: inline-flex;
  }

  /* Menu button and language switcher share the first row; the filters wrap onto their own full-width row */
  .top-bar {
    position: static;
    padding: var(--space-3) var(--space-4);
    flex-wrap: wrap;
  }

  .top-bar .top-bar-language {
    order: 2;
  }

  .top-bar > :not(.menu-button):not(.top-bar-language) {
    order: 3;
    flex: 1 0 100%;
  }

  /* Fixed-width SVG/bar charts inside views can exceed a phone viewport; scroll the content area instead of the whole page */
  .main-content {
    padding: var(--space-4);
    overflow-x: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-shell,
  .sidebar,
  .collapse-icon,
  .nav-link {
    transition: none;
  }
}
</style>
