<script setup>
import { ref } from "vue";
import { Icon } from "@iconify/vue";
const faqItems = ref([
  {
    question: "What wedding planning services do you offer?",
    answer:
      "We offer full-service planning, day-of coordination, vendor management, event design, and more for weddings of all sizes.",
  },
  {
    question: "How far in advance should we book Trovve Events?",
    answer:
      "We recommend booking at least 6-12 months before your wedding date to ensure availability and thorough planning.",
  },
  {
    question: "Can you help us find and book vendors?",
    answer:
      "Absolutely! We have strong relationships with top vendors and will help you select and book the best for your celebration.",
  },
  {
    question: "Do you offer custom wedding packages?",
    answer:
      "Yes, we tailor our packages to fit your vision, budget, and unique needs. Contact us for a personalized quote.",
  },
  {
    question: "Will you be present on our wedding day?",
    answer:
      "Our team will be on-site to manage every detail, so you can relax and enjoy your special day with loved ones.",
  },
]);
</script>

<template>
  <div class="faq bg-darkgray">
    <SharedSectionSpacer />
    <div class="container-lg">
      <v-row>
        <v-col cols="12" lg="4">
          <SharedLeftSideDarkHeading number="08" title="FAQs" />
        </v-col>
        <v-col cols="12" lg="8">
          <div class="d-flex flex-column ga-11">
            <SharedCommonHeading
              class="mw-670"
              title="Frequently Asked Questions"
              subtitle="Learn more about our wedding planning process, packages, and how Trovve Events can make your celebration unforgettable."
            />
          </div>

          <div class="mt-lg-16 mt-8">
            <v-expansion-panels
              variant="accordion"
              elevation="0"
              class="faq-panels"
            >
              <v-expansion-panel v-for="(item, i) in faqItems" :key="i">
                <v-expansion-panel-title
                  expand-icon="mdi-plus"
                  collapse-icon="mdi-close"
                  class="faq-title px-0"
                >
                  <span class="text-h4">{{ item.question }}</span>
                </v-expansion-panel-title>

                <v-expansion-panel-text class="faq-text text-body-1 px-0">
                  {{ item.answer }}
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </div>
        </v-col>
      </v-row>
    </div>
    <SharedSectionSpacer />
  </div>
</template>
