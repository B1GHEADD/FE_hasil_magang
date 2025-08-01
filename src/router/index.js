import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import BajuWanita from "@/views/Wanita/BajuWanitaView.vue";
import CelanaWanita from '@/views/Wanita/CelanaWanitaView.vue'
import BajuLaki from '@/views/Laki/BajuLakiView.vue'
import CelanaLaki from '@/views/Laki/CelanaLakiView.vue'
import BajuAnak from '@/views/Anak/BajuAnakView.vue'
import CelanaAnak from '@/views/Anak/CelanaAnakView.vue'
import BajuBayi from '@/views/Bayi/BajuBayiView.vue'
import CelanaBayi from '@/views/Bayi/CelanaBayiView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: HomeView,
    },
    {
      path: "/login",
      name: "Login",
      component: LoginView,
    },
    {
      path: "/baju-wanita",
      name: "BajuWanita",
      component: BajuWanita,
    },
    {
      path: "/celana-wanita",
      name: "CelanaWanita",
      component: CelanaWanita,
    },
    {
      path: "/baju-laki",
      name: "BajuLaki",
      component: BajuLaki,
    },
    {
      path: "/celana-laki",
      name: "CelanaLaki",
      component: CelanaLaki,
    },
    {
      path: "/baju-anak",
      name: "BajuAnak",
      component: BajuAnak,
    },
    {
      path: "/celana-anak",
      name: "CelanaAnak",
      component: CelanaAnak,
    },
    {
      path: "/baju-bayi",
      name: "BajuBayi",
      component: BajuBayi,
    },
    {
      path: "/celana-bayi",
      name: "CelanaBayi",
      component: CelanaBayi,
    },
  ],
});

export default router;
