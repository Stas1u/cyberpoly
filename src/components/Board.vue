<template>
  <div class="board-container">
    <div class="board-shadow"></div>
    <img src="/board.png" alt="Cyberpoly Board" class="board-image" />
    <img src="/logo.png" alt="Logo" class="logo-image" />
    <div class="fields">
      <div
        v-for="(field, index) in fields"
        :key="index"
        class="field"
        :style="getFieldStyle(index)"
        v-tooltip="field.name"
      >
        <img v-if="['start', 'card', 'prison', 'prison_go_to', 'chill', 'multi'].includes(field.type)" class="field-image" :src="field.url" />
        <div 
          v-if="field.type === 'building'" 
          :class="['card-building', index <= 10? 'card-building-bottom': index <= 20? 'card-building-left': index <= 30? 'card-building-top': index <= 40? 'card-building-right': '']" 
          :style="{'background-color': field.color}"
        ></div>
        <div 
          v-if="field.type === 'building'" 
          :class="['card-money', index <= 10? 'card-money-bottom': index <= 20? 'card-money-left': index <= 30? 'card-money-top': index <= 40? 'card-money-right': '']"
        >
          {{ field.rent }} $
        </div>
      </div>
      <slot></slot>
    </div>
  </div>

</template>

<script>
import fieldsData from '../../data/fields.json';

export default {
  name: 'Board',
  data() {
    return {
      fields: fieldsData,
    };
  },
  methods: {
    getFieldStyle(index) {
      const shift = x => `calc(var(--field-size) * ${x})`
      if (index === 0)
        return { bottom: 0, right: 0, width: shift(1.5) }
      else if (index < 10)
        return { bottom: 0, right: shift(index + .5)} 
      else if (index == 10)
        return { bottom: 0, left: 0, width: shift(1.5)}
      else if (index < 20)
        return { left: 0, bottom: shift(index - 9.5), width: shift(1.5), height: shift(1) }
      else if (index == 20)
        return { left: 0, top: 0, width: shift(1.5) }
      else if (index < 30)
        return { left: shift(index - 19.5), top: 0 }
      else if (index == 30)
        return { right: 0, top: 0, width: shift(1.5) }
      else 
        return { right: 0, top: shift(index - 29.5), width: shift(1.5), height: shift(1)}
    },
  },
};
</script>

<style scoped>

.board-container {
  --board-size:  min(85vw, 85vh);
  --field-size: calc(var(--board-size) / 12);

  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  margin: auto;
  width: var(--board-size);
  height: var(--board-size);
}
.board-shadow {
  position: fixed;
  width: min(95vw, 95vh);
  height: min(95vw, 95vh);
  top: 0; right: 0;
  left: 0; bottom: 0;
  margin: auto;
  background-color: rgb(0, 0, 0, .45);
  z-index: -1;
  border-radius: 5%;
}

.board-image {
  width: 100%;
  height: 100%;
}

.fields {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.field {
  position: absolute;
  width: var(--field-size); /* Adjust field width */
  height: calc(var(--field-size) * 1.5); /* Adjust field height */
  border: 1px solid black;
  box-sizing: border-box;
  outline: 1px solid white;
}
.field-image{
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  right: 0;
}

.field-name {
  padding: 5px;
  font-size: 12px;
  text-align: center;
  color: white;
}
.card-building {
  position: absolute;
}
.card-building-bottom{
  width: 100%;
  height: 22%;
  border-bottom: 1px solid white;
}
.card-building-left {
  width: 22%;
  height: 100%;
  border-left: 1px solid white;
  right: 0;
}
.card-building-top {
  width: 100%;
  height: 22%;
  border-top: 1px solid white;
  bottom: 0;
}
.card-building-right {
  height: 100%;
  width: 22%;
  border-right: 1px solid white;
}
.card-money {
  color: #85f3e7;
  font-size: .8rem;
  position: absolute;
}
.card-money-bottom {
  bottom: 0;
  left: 0; right: 0;
  margin: auto;
}
.card-money-left {
  left: 0;
  top: 0;
  bottom: 0;
  margin: 0;
  writing-mode: vertical-rl;
  text-orientation: mixed;
}
.card-money-top {
  top: 0;
  left: 0; right: 0;
  margin: auto;
}
.card-money-right {
  right: 0;
  top: 0; bottom: 0;
  margin: auto;
  writing-mode: vertical-lr;
  text-orientation: mixed;
  transform: rotate(180deg);
}
.tax-payment {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  margin: auto;
  color: white;
}
.logo-image {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  margin: auto;
  width: 20vw;
}
</style>