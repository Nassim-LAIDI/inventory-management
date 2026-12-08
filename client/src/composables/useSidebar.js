import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

const STORAGE_KEY = 'inventory.sidebarCollapsed'

// localStorage can throw (private mode, blocked storage), so always guard it
const readStored = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true'
  } catch (err) {
    return false
  }
}

const writeStored = (value) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value))
  } catch (err) {
    // Persistence is best-effort only
  }
}

export function useSidebar() {
  const isCollapsed = ref(readStored())
  const isTablet = ref(false) // <= 1024px: forced icon-only
  const isMobile = ref(false) // <= 768px: off-canvas drawer, always full width
  const isDrawerOpen = ref(false)

  // Icon-only is driven by one flag so CSS has a single "compact" code path.
  // Never compact on mobile: the drawer always shows labels.
  const isCompact = computed(() => !isMobile.value && (isCollapsed.value || isTablet.value))

  const toggleCollapsed = () => { isCollapsed.value = !isCollapsed.value }
  const closeDrawer = () => { isDrawerOpen.value = false }
  const openDrawer = () => { isDrawerOpen.value = true }

  watch(isCollapsed, writeStored)

  let tabletQuery
  let mobileQuery
  const sync = () => {
    isTablet.value = tabletQuery.matches
    isMobile.value = mobileQuery.matches
    if (!isMobile.value) isDrawerOpen.value = false
  }

  onMounted(() => {
    tabletQuery = window.matchMedia('(max-width: 1024px)')
    mobileQuery = window.matchMedia('(max-width: 768px)')
    sync()
    tabletQuery.addEventListener('change', sync)
    mobileQuery.addEventListener('change', sync)
  })

  onBeforeUnmount(() => {
    tabletQuery?.removeEventListener('change', sync)
    mobileQuery?.removeEventListener('change', sync)
  })

  return {
    isCollapsed,
    isTablet,
    isMobile,
    isCompact,
    isDrawerOpen,
    toggleCollapsed,
    openDrawer,
    closeDrawer
  }
}
