<template>
  <div class="player" :style="playerStyle"></div>
</template>

<script>
import { queuePostFlushCb } from 'vue';

export default {
  name: 'Player',
  props: {
    player: {
      type: Object,
      required: true,
    },
  },
  computed: {
    playerStyle() {
      const index = this.player.position
      const shift = x => `calc(var(--field-size) * ${x})`

      const playerShift = x => `calc(${x} - (var(--player-size) / 2))`

      // const
      let position = {} 
      if (index === 0)
        position = { bottom: shift(0.75), right: shift(0.75) }
      else if (index < 10)
        position = { bottom: shift(0.75), right: shift(index + 1)} 
      else if (index == 10)
        position = { bottom: shift(0.75), left: shift(0.75) }
      else if (index < 20)
        position = { left: shift(0.75), bottom: shift(index - 9) }
      else if (index == 20)
        position = { left: shift(0.75), top: shift(0.75) }
      else if (index < 30)
        position = { left: shift(index - 19), top: shift(0.75) }
      else if (index == 30)
        position = { right: shift(0.75), top: shift(0.75) }
      else 
        position = { right: shift(0.75), top: shift(index - 29) }

      position.backgroundColor = this.player.color

      for (const dir of ["bottom", "top", "left", "right"])
        if (position[dir]) position[dir] = playerShift(position[dir])

      return position
    },
  },
};
</script>

<style scoped>
.player {
  --player-size: 20px;

  position: absolute;
  width: var(--player-size);
  height: var(--player-size);
  border-radius: 50%;
  border: 2px solid black;
}
</style>