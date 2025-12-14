<template>
  <div id="app">
    <Board v-if="players.length !== 0">
      <Player v-for="player in players" :key="player.id" :player="player" />
    </Board>
    <div class="left-panel" v-if="players.length !== 0">
      <ShowPlayers
        :players="players"
        :current-player="currentPlayerIndex"
      />
      <UserPanel
        
        :balance="players[currentPlayerIndex].balance"
        :ownedBuildings="players[currentPlayerIndex].ownedBuildings"
        @move-player="movePlayer"
      />
    </div>
    <SelectPlayer 
      v-if="players.length === 0"
      @add-players="p => players = p"
    />
    <Modal v-if="showModal" @close="closeModal">
      <div v-if="modalContent.type === 'buy'">
        <h2>{{ modalContent.field.name }}</h2>
        <p>Cena: ${{ modalContent.field.payment }}</p>
        <div class="d-flex justify-content-center gap-3">
          <button @click="buyProperty" class="btn btn-outline-light">Kup</button>
          <button @click="closeModal" class="btn btn-outline-light">Anuluj</button>
        </div>
      </div>
      <div v-if="modalContent.type === 'card'">
        <h2>{{ modalContent.card.name }}</h2>
        <p>{{ modalContent.card.description }}</p>
      </div>
       <div v-if="modalContent.type === 'prison'">
        <h2>Jesreś w Izolacji systemowej</h2>
        <button @click="tryToEscape">Spróbuj zhakować (1/6 chance)</button>
        <button @click="payToEscape">Zapłać 50$</button>
      </div>
    </Modal>
  </div>
</template>

<script>
import Board from './components/Board.vue';
import Player from './components/Player.vue';
import UserPanel from './components/UserPanel.vue';
import Modal from './components/Modal.vue';
import fieldsData from '../data/fields.json';
import cardsData from '../data/cards.json';
import SelectPlayer from './components/SelectPlayer.vue';
import ShowPlayers from './components/ShowPlayers.vue';

export default {
  name: 'App',
  components: {
    Board,
    Player,
    UserPanel,
    Modal,
    SelectPlayer,
    ShowPlayers
  },
  data() {
    return {
      fields: fieldsData.map(field => ({ ...field, owner: null })),
      cards: cardsData,
      players: [],/*[
        { id: 1, position: 0, balance: 1500, ownedBuildings: [], inPrison: false, color: 'red' },
        { id: 2, position: 0, balance: 1500, ownedBuildings: [], inPrison: false, color: 'blue' },
        { id: 3, position: 0, balance: 1500, ownedBuildings: [], inPrison: false, color: 'green' },
        { id: 4, position: 0, balance: 1500, ownedBuildings: [], inPrison: false, color: 'yellow' },
      ]*/
      currentPlayerIndex: 0,
      showModal: false,
      modalContent: {},
    };
  },
  methods: {
    movePlayer() {
      const currentPlayer = this.players[this.currentPlayerIndex];
      if (currentPlayer.inPrison) {
        this.handlePrisonTurn();
        return;
      }

      const roll = Math.floor(Math.random() * 12) + 1;
      currentPlayer.position = (currentPlayer.position + roll) % this.fields.length;
      this.handleFieldAction();
    },
    handleFieldAction() {
      const currentPlayer = this.players[this.currentPlayerIndex];
      const field = this.fields[currentPlayer.position];

      switch (field.type) {
        case 'building':
        case 'multi':
          this.handlePropertyField(field);
          break;
        case 'card':
          this.drawCard();
          break;
        case 'tax':
          this.payTax(field.payment);
          break;
        case 'prison_go_to':
          this.goToPrison();
          break;
        default:
          this.nextTurn();
      }
    },
    handlePropertyField(field) {
      const currentPlayer = this.players[this.currentPlayerIndex];
      if (!field.owner) {
        this.modalContent = { type: 'buy', field: field };
        this.showModal = true;
      } else if (field.owner !== currentPlayer.id) {
        this.payRent(field);
      } else {
        this.nextTurn();
      }
    },
    buyProperty() {
      const currentPlayer = this.players[this.currentPlayerIndex];
      const field = this.modalContent.field;
      if (currentPlayer.balance >= field.payment) {
        currentPlayer.balance -= field.payment;
        currentPlayer.ownedBuildings.push(field);
        field.owner = currentPlayer.id;
      }
      this.closeModal();
      this.nextTurn();
    },
    payRent(field) {
      const currentPlayer = this.players[this.currentPlayerIndex];
      const owner = this.players.find(p => p.id === field.owner);
      if (owner.inPrison) {
        this.nextTurn();
        return;
      }

      let rent = 0;
      if (field.type === 'building') {
        rent = field.rent;
      } else if (field.type === 'multi') {
        const multiCount = owner.ownedBuildings.filter(b => b.type === 'multi').length;
        rent = [50, 100, 150, 200][multiCount - 1];
      }
      
      if (currentPlayer.balance < rent) {
        alert(`Player ${currentPlayer.id} has lost!`);
      } else {
        currentPlayer.balance -= rent;
        owner.balance += rent;
      }
      this.nextTurn();
    },
    drawCard() {
      const card = this.cards[Math.floor(Math.random() * this.cards.length)];
      this.modalContent = { type: 'card', card: card };
      this.showModal = true;
      this.executeCardAction(card);
    },
    executeCardAction(card) {
        const currentPlayer = this.players[this.currentPlayerIndex];
        switch(card.action) {
            case 'pay':
                currentPlayer.balance -= card.param;
                break;
            case 'reward':
                currentPlayer.balance += card.param;
                break;
            case 'move':
                currentPlayer.position = (currentPlayer.position + card.param) % this.fields.length;
                this.handleFieldAction();
                break;
            case 'goto':
                currentPlayer.position = card.param;
                this.handleFieldAction();
                break;
            case 'jail':
                this.goToPrison();
                break;
        }
    },
    payTax(amount) {
      const currentPlayer = this.players[this.currentPlayerIndex];
       if (currentPlayer.balance < amount) {
        alert(`Player ${currentPlayer.id} has lost!`);
      } else {
        currentPlayer.balance -= amount;
      }
      this.nextTurn();
    },
    goToPrison() {
      const currentPlayer = this.players[this.currentPlayerIndex];
      currentPlayer.inPrison = true;
      currentPlayer.position = this.fields.findIndex(f => f.type === 'prison');
      this.nextTurn();
    },
     handlePrisonTurn() {
      this.modalContent = { type: 'prison' };
      this.showModal = true;
    },
    tryToEscape() {
      const roll = Math.floor(Math.random() * 6) + 1;
      if (roll === 6) {
        const currentPlayer = this.players[this.currentPlayerIndex];
        currentPlayer.inPrison = false;
        this.closeModal();
        this.nextTurn();
      } else {
        alert("Failed to escape!");
        this.closeModal();
        this.nextTurn();
      }
    },
    payToEscape() {
      const currentPlayer = this.players[this.currentPlayerIndex];
      if (currentPlayer.balance >= 50) {
        currentPlayer.balance -= 50;
        currentPlayer.inPrison = false;
        this.closeModal();
        this.nextTurn();
      } else {
        alert("Not enough money to escape!");
      }
    },
    closeModal() {
      this.showModal = false;
      this.modalContent = {};
    },
    nextTurn() {
      this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
    }
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
body {
  background-image: url("/public/background.jpg");
  background-size: cover;
}
.left-panel {
  width: calc(min(90vw, 90vh) / 2);
  position: fixed;
  left: 10px;
  top: 0; bottom: 0;
  margin: auto;
  height: min(95vw, 95vh);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
</style>