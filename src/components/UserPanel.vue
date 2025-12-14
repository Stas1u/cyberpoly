<template>
  <div class="user-panel" >
    <div class="player-info">
      <span><strong>Saldo:</strong> ${{ balance }}</span>
    </div>
    <div class="actions my-3">
      <button @click="movePlayer" class="btn btn-outline-light">Rusz się</button>
    </div>
    <div class="owned-buildings">
      <h3>Kupione antywirusy:</h3>
      <div>
        {{ ownedBuildings.map(b => b.name).join(", ") }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserPanel',
  props: {
    balance: {
      type: Number,
      required: true,
    },
    ownedBuildings: {
      type: Array,
      required: true,
    },
  },
  methods: {
    movePlayer() {
      this.$emit('move-player');
    },
  },
};
</script>

<style scoped>
.user-panel {
  color: white;
  height: fit-content;
  background-color: rgb(0, 0, 0, .45);
  border-radius: 2rem;
  padding-block: 2.5rem;
}
</style>