<script setup lang="ts">
import { LoaderCircle } from "@lucide/vue";
import { useLocalStorage } from "@vueuse/core";

const loadingState = useLocalStorage('loading', false);
</script>
<template>
  <div>

    <!-- LOADING OVERLAY -->
    <div v-if="loadingState"
         class="bg-black/30 fixed inset-0 flex flex-col items-center justify-center z-50">
      <LoaderCircle class="size-24 animate-spin"></LoaderCircle>
      Loading...
    </div>

    <!-- CONTENT -->
    <main class="col-start-2 col-end-5 row-start-2 row-end-3 overflow-auto">
      <RouterView />
    </main>

  </div>
</template>

<style>

</style>
