<template>
    <div class="show-players">
        <div class="h4">Gracze</div>
        <div v-for="player in players" class="s-player-container my-2">
            <div class="player-color" :style="{'background-color': player.color}"></div>
            <div :class="['player-name', player.id - 1 === currentPlayer? 'current-player-name': '']">{{ player.name }} (${{ player.balance }})</div>
        </div>
    </div>
</template>

<script>
    export default {
        props: {
            players: Array,
            currentPlayer: Number
        }
    }
</script>

<style>
    .show-players {
        color: white;
        height: fit-content;
        background-color: rgb(0, 0, 0, .45);
        border-radius: 2rem;
        padding-block: 1rem;
        min-height: 200px;
    }
    .s-player-container {
        padding-inline: 2rem;
        display: flex;
        align-items: center;
    }
    .player-color {
        width: 1.5rem;
        height: 1.5rem;
        border-radius: 50%;
        margin-right: 1rem;
    }
    .player-name {
        font-size: 1rem;
    }
    .current-player-name {
        font-weight: 900;
    }
</style>