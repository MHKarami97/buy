import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import { scrollBehavior } from './scrollBehavior.js'

var HomeView = () => import('../views/HomeView.vue')
var ListsView = () => import('../views/ListsView.vue')
var SettingsView = () => import('../views/SettingsView.vue')
var ChecklistDetailView = () => import('../views/ChecklistDetailView.vue')
var ShoppingListView = () => import('../views/ShoppingListView.vue')
var LowStockView = () => import('../views/LowStockView.vue')
var OccasionsView = () => import('../views/OccasionsView.vue')
var OccasionShoppingView = () => import('../views/OccasionShoppingView.vue')
var GuideView = () => import('../views/GuideView.vue')
var CompareView = () => import('../views/CompareView.vue')
var CostReportView = () => import('../views/CostReportView.vue')

var SITE_ORIGIN = 'https://buy.mhkarami97.ir'
var DEFAULT_TITLE = 'خرید هوشمند | مدیریت لیست خرید خانه، راهنمای کالا و گزارش هزینه'
var DEFAULT_DESC = 'خرید هوشمند خانه؛ مدیریت ۹ دسته‌ی کالای مصرفی، لیست خرید با قیمت و خروجی PDF، راهنمای بررسی ترکیبات، هشدار کمبود، مقایسه کالا، اسکن بارکد و گزارش هزینه ماهانه.'

var routes = [
  { path: '/reports', name: 'reports', component: () => import('../views/ReportsView.vue'), meta: { title: 'گزارش مصرف | خرید هوشمند', description: 'تحلیل سرعت مصرف اقلام خانه و پیش‌بینی زمان تمام‌شدن کالاها در خرید هوشمند.' } }, // quantity-history-feature
  { path: '/history/:templateId/:categoryId/:itemId', name: 'item-history', component: () => import('../views/ItemHistoryView.vue'), props: true, meta: { title: 'تاریخچه مصرف کالا | خرید هوشمند', description: 'مشاهده سابقه خرید و تغییر موجودی کالا در خرید هوشمند.' } },
  { path: '/', name: 'home', component: HomeView, meta: { title: DEFAULT_TITLE, description: DEFAULT_DESC } },
  { path: '/lists', name: 'lists', component: ListsView, meta: { title: 'همه‌ی لیست‌ها | خرید هوشمند', description: 'مدیریت ۹ لیست پیش‌فرض خرید خانه و ساخت دسته‌بندی و لیست‌های شخصی.' } },
  { path: '/settings', name: 'settings', component: SettingsView, meta: { title: 'تنظیمات و پشتیبان‌گیری | خرید هوشمند', description: 'تنظیمات ظاهر، پشتیبان‌گیری و مدیریت داده‌های خرید هوشمند.', robots: 'noindex, follow' } },
  { path: '/shopping-list', name: 'shopping-list', component: ShoppingListView, meta: { title: 'لیست خرید | خرید هوشمند', description: 'جمع‌آوری یکجای اقلام موردنیاز خرید با ثبت قیمت واحد و خروجی PDF.' } },
  { path: '/low-stock', name: 'low-stock', component: LowStockView, meta: { title: 'مواد کم و رو‌به‌اتمام | خرید هوشمند', description: 'مشاهده و مدیریت اقلامی که موجودی آن‌ها در حال اتمام است.' } },
  { path: '/guide', name: 'guide', component: GuideView, meta: { title: 'راهنمای خرید و بررسی برچسب | خرید هوشمند', description: 'راهنمای انتخاب کالای سالم و شناسایی ترکیبات و مواد پرهیزی روی برچسب محصولات.' } },
  { path: '/compare', name: 'compare', component: CompareView, meta: { title: 'مقایسه کالا | خرید هوشمند', description: 'مقایسه دو کالا بر اساس قیمت، مقدار و مشخصات برای خرید به‌صرفه‌تر.' } },
  { path: '/spending', name: 'spending', component: CostReportView, meta: { title: 'هزینه ماهانه | خرید هوشمند', description: 'گزارش و نمودار هزینه‌های خرید ماهانه خانه بر اساس تقویم شمسی.' } },
  { path: '/scanner', name: 'scanner', component: () => import('../views/BarcodeScannerView.vue'), meta: { title: 'بارکدخوان هوشمند | خرید هوشمند', description: 'اسکن بارکد و کد QR کالاها همراه با تشخیص کشور سازنده و اطلاعات استاندارد.' } },
  { path: '/occasions', name: 'occasions', component: OccasionsView, meta: { title: 'خرید مناسبتی | خرید هوشمند', description: 'برنامه‌ریزی و مدیریت لیست خرید ویژه مهمانی‌ها و مناسبت‌ها.' } },
  { path: '/occasions/shopping', name: 'occasion-shopping', component: OccasionShoppingView, meta: { title: 'اقلام خرید مناسبتی | خرید هوشمند', description: 'مشاهده و مدیریت اقلام انتخاب‌شده برای خرید مناسبتی.' } },
  { path: '/checklist/:id', name: 'checklist-detail', component: ChecklistDetailView, props: true, meta: { title: 'جزئیات لیست خرید | خرید هوشمند', description: 'مدیریت آیتم‌ها، موجودی و دسته‌بندی لیست خرید خانه.' } }
]

function setMetaAttr(selector, attr, value) {
  var el = document.querySelector(selector)
  if (el && value) el.setAttribute(attr, value)
}

var router = createRouter({
  history: typeof window !== 'undefined' ? createWebHistory() : createMemoryHistory(),
  routes,
  scrollBehavior
})

router.afterEach((to) => {
  if (typeof document === 'undefined') return
  var title = to.meta?.title || DEFAULT_TITLE
  var desc = to.meta?.description || DEFAULT_DESC
  var canonicalUrl = `${SITE_ORIGIN}${to.path === '/' ? '/' : to.path}`
  document.title = title
  setMetaAttr('meta[name="description"]', 'content', desc)
  setMetaAttr('meta[name="robots"]', 'content', to.meta?.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
  setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl)
  setMetaAttr('meta[property="og:title"]', 'content', title)
  setMetaAttr('meta[property="og:description"]', 'content', desc)
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl)
  setMetaAttr('meta[name="twitter:title"]', 'content', title)
  setMetaAttr('meta[name="twitter:description"]', 'content', desc)
})

export { scrollBehavior }
export default router
