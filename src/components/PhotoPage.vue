<template>
  <div class="photo-page">
    <h2>Recycle Bin Near You</h2>
    <img src="/src/assets/photo.png" alt="照片" style="max-width: 90%; height: auto;">
    <br>
    <!-- 返回大厅按钮（悬浮右上角） -->
    <button class="back-btn" @click="goToHall">Home</button>

    <router-link to="/map">
      <button class="start-btn">Go To Nearest Recycle Bin </button>
    </router-link>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function goToMap() {
  router.push('/map')
}
</script>

<style scoped>
.start-btn {
  position: absolute;
  bottom: 20px; /* 距离图片底部20px */
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 20px;
  font-size: 18px;
  background-color: white;
  color: black;
  border: 2px solid #333;
  border-radius: 5px;
  cursor: pointer;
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
.photo-page {
  text-align: center;
  padding: 20px;
}
</style>
