<template>
  <div class="map-page">
    <!-- 返回大厅按钮（悬浮右上角） -->
    <button class="back-btn" @click="goToHall">Home</button>

    <h2>The waze</h2>
    <img src="/src/assets/map.jpg" alt="地图" class="map-img">
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function goToHall() {
  router.push('/')
}
</script>

<style scoped>
.map-page {
  position: relative;
  text-align: center;
  padding: 20px;
}

.map-img {
  max-width: 90%;
  height: auto;
}

/* 悬浮返回按钮样式 */
.back-btn {
  position: absolute;
  top: 20px;
  left: 20px;
  background-color: white;
  color: black;
  border: 2px solid #333;
  padding: 12px 20px;
  font-size: 16px;
  border-radius: 8px;
  cursor: pointer;
  z-index: 10;
}

.back-btn:hover {
  background-color: white;
}
</style>
