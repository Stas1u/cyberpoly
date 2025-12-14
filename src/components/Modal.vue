<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-content">
      <slot></slot>
      <button @click="close" class="btn btn-outline-light close-modal">Zamknij</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Modal',
  methods: {
    close() {
      this.$emit('close');
    },
  },
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  margin: auto;
  width: 40vw;
  height: fit-content;
  min-height: 260px;
  background-color: rgba(0, 0, 0, 0.9);
  border-radius: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white
}

.modal-content {
  padding: 20px;
}
.close-modal {
  width: fit-content;
}
</style>