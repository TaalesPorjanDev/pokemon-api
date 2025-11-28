const vm = new Vue({
  el: '#app',
  data: {
    pokemonDigitado: '',
    resultado: null,
  },
  methods: {
    iniciarBusca() {
      fetch(`https://pokeapi.co/api/v2/pokemon/${this.pokemonDigitado}`)
        .then((response) => response.json())
        .then((dados) => (this.resultado = dados));
    },
  },
});
