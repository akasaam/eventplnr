<script setup lang="ts">
import { Icon } from "@iconify/vue";
import AnimatedIcon from "/images/svgs/dark-astrisk.svg";
import AnimatedIconPrimary from "/images/svgs/primary-astrisk.svg";
const menuOpen = ref(false); // Controls the v-menu open state
interface Item {
  title: string;
  url: string;
}

const items: Item[] = [
  { title: "Home", url: "/" },
  { title: "About", url: "/about" },
  { title: "Services", url: "/services" },
  { title: "Weddings", url: "/projects" },
  { title: "Blog", url: "/blog" },
  { title: "Contact", url: "/contact" },
];
</script>

<template>
  <v-menu v-model="menuOpen" :close-on-content-click="false">
    <template v-slot:activator="{ props }">
      <v-btn
        class="custom-hover-primary"
        rounded="pill"
        variant="text"
        v-bind="props"
        icon
      >
        <v-avatar size="50" color="white">
          <Icon icon="tabler:menu" height="30" />
        </v-avatar>
      </v-btn>
    </template>
    <v-sheet
      rounded="lg"
      width="380"
      elevation="10"
      class="pa-6 mt-n12 bg-accent"
    >
      <div class="d-flex align-center justify-space-between border-b pb-4">
        <p class="text-subtitle-1 text-dark">Menu</p>
        <v-btn
          size="35"
          color="dark"
          icon
          variant="text"
          @click="menuOpen = false"
          ><Icon icon="tabler:x" height="26"
        /></v-btn>
      </div>
      <ul class="menu-list d-flex flex-column ga-2 py-4">
        <li v-for="(item, index) in items" :key="index">
          <NuxtLink :to="item.url" class="text-dark font-weight-bold text-h5">
            <span class="d-flex align-center">
              <img
                :src="AnimatedIcon"
                alt="icon"
                class="icon-rotate hide-icon dark-icon"
              />
              <img
                :src="AnimatedIconPrimary"
                alt="icon"
                class="icon-rotate hide-icon primary-icon"
              />
              {{ item.title }}
            </span>
          </NuxtLink>
        </li>
      </ul>
      <!-- Removed Sign in / Sign up buttons -->
      <div class="d-flex flex-column pt-6">
        <a
          href="tel:+1-212-456-7890"
          class="text-dark text-decoration-none opacity-50 hover-opacity-100 text-subtitle-2"
          >+1-212-456-7890</a
        >
        <a
          href="mailto:hello@trovveevents.com"
          class="text-dark text-decoration-none text-h4"
          >hello@trovveevents.com</a
        >
      </div>
    </v-sheet>
  </v-menu>
</template>
