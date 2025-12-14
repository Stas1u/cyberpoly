<template>
    <div class="select-players-main px-5 py-3">
        <div class="h1 text-white">Rozpocznij grę</div>
        <div class="btn-group my-4">
            <button 
                v-for="i in [1, 2, 3, 4]" 
                :class="['btn', 'btn-primary', i !== selectedPlayerNum? 'active': '', 'py-3']"
                @click="() => selectedPlayerNum = i"
            >
                <i class="bi bi-person-fill fs-2"></i> <br>
                {{ i }} graczy
            </button>
        </div>
        <div 
            :class="['form-floating', 'mb-3', i > selectedPlayerNum? 'invisible': '']"
            v-for="i in [1, 2, 3, 4]"
        >
            <input 
                v-model="names[i - 1]"
                type="text" 
                class="form-control bg-transparent text-white" 
                :id="`player-${i}`" 
                :placeholder="`Gracz ${i}`"
            >
            <label :for="`player-${i}`" class="text-white">Nazwa gracza</label>
        </div>
        <div class="btn btn-primary" @click="sendPlayers">Rozpocznij grę</div>
    </div>
</template>

<script>
    export default {
        emits: ["addPlayers"],
        data() {
            return {
                selectedPlayerNum: 4,
                names: ["", "", "", ""],
                colors: ["red", "blue", "green", "yellow"]
            }
        },
        methods: {
            sendPlayers(){
                const players = Array.from(
                    new Array(this.selectedPlayerNum),
                    (_, i) => ({
                        id: i + 1, 
                        position: 0,
                        balance: 1500, 
                        ownedBuildings: [], 
                        inPrison: false, 
                        color: this.colors[i],
                        name: this.names[i]
                    })
                )
                console.log(players)
                this.$emit("addPlayers", players)
            }
        }
    }
</script>

<style scoped>
    .select-players-main {
        width: min(70vw, 70vh);
        height: fit-content;
        position: fixed;
        top: 0; left: 0; bottom: 0; right: 0;
        margin: auto;
        background-color: rgb(0, 0, 0, .55);
    }
</style>