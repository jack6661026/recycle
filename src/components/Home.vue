<template>
  <div class="hall">
    <div class="image-container">
      <!-- 大厅照片 -->
      <img src="/src/assets/hall.jpg" alt="大厅" class="hall-img">

      <!-- 开始按钮（覆盖在图片中间） -->
      <button class="start-btn" @click="showDialog = true">Start</button>

      <!-- 覆盖整个图片的提示框 -->
      <div v-if="showDialog" class="overlay">
        <div class="dialog">
          <p>U need to open your location</p>
          <router-link to="/photo"><button>agree</button></router-link>
          <router-link to="/photo"><button>dont</button></router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const showDialog = ref(false);
</script>

<style scoped>
.hall {
  text-align: center;
  padding: 20px;
}

/* 图片容器，用来定位按钮和提示框 */
.image-container {
  position: relative;
  display: inline-block;
}

.hall-img {
  max-width: 90%;
  height: auto;
  display: block;
}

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

/* 半透明背景覆盖整个图片 */
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5); /* 半透明黑色背景 */
  display: flex;
  align-items: center;
  justify-content: center;
}


/* 中间的提示框 */
.dialog {
  background: white;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}
.dialog button {
  margin: 5px;
  padding: 8px 16px;
}
</style>
