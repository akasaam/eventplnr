<script setup lang="ts">
import { Icon } from "@iconify/vue";
import Bg from "/images/background/feature-img.jpg";
const items = [
  {
    title: "Branding",
  },
  {
    title: "Web development",
  },
  {
    title: "Agency",
  },
  {
    title: "Content creation",
  },
  {
    title: "SaaS",
  },
  { title: "Venue Selection" },
  { title: "Event Design" },
  { title: "Floral Arrangements" },
  { title: "Vendor Coordination" },
  { title: "Day-of Management" },
  { title: "Destination Weddings" },
  { title: "Catering & Cakes" },
  { title: "Photography & Videography" },
  { title: "Invitations & Stationery" },
  { title: "Entertainment" },
  { title: "Guest Management" },
  { title: "Custom Decor" },
  { title: "Luxury Experiences" },
  { title: "Personalized Touches" },
  { title: "Rehearsal Dinners" },
  { title: "Bridal Styling" },
  { title: "Groom Styling" },
  { title: "Transportation" },
  { title: "Honeymoon Planning" },
  { title: "Anniversary Events" },
  { title: "Engagement Parties" },
  { title: "Proposal Planning" },
  { title: "Family Celebrations" },
  { title: "Cultural Traditions" },
  { title: "Budget Planning" },
  { title: "Timeline Creation" },
  { title: "On-site Support" },
  { title: "VIP Services" },
  { title: "Memorable Moments" },
  { title: "Stress-Free Planning" },
];
</script>

<template>
  <div class="lh-0">
    <img :src="Bg" class="w-100" />
  </div>
  <div
    class="marquee w-100 d-flex align-items-center overflow-hidden bg-primary py-6"
  >
    <div class="marquee-content d-flex align-items-center ga-8">
      <div
        class="d-flex align-center ga-8 flex-shrink-0"
        v-for="(item, index) in items"
        :key="index"
      >
        <h4 class="text-h4 text-secondary">{{ item.title }}</h4>
        <Icon
          icon="ci:dot-05-xl"
          class="text-secondary opacity-20"
          height="22"
        />
      </div>
    </div>
  </div>
</template>
