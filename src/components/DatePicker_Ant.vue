<template>
  <div>
    <h1>Conjunto de Datas de Folga</h1>
    <div class="form-group">
      <label for="datepicker">Data:</label>
      <input type="date" id="datepicker" v-model="novaData" class="form-control">
      <button @click="adicionarData" class="btn btn-primary">Adicionar Data</button>
    </div>
    <ul class="list-group">
      <li class="list-group-item" v-for="(date, index) in datas" :key="index">
        {{ date }}
        <button @click="removeDate(index)" class="btn btn-danger btn-sm float-right">Remover</button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
    props: {
        index: {
            type: Number,
            required: false,
            default: 0
        },
        title: {
            type: String,
            required: false
        },
        datas: {
            type: String,
            required: false
        },
    },
  data() {
    return {
      novaData: "",
      dates: []
    };
  },
  methods: {
    adicionarData() {
      if (this.novaData) {
        this.dates.push(this.novaData);
        this.novaData = "";
      }
    },
    removeDate(index) {
      this.dates.splice(index, 1);
    }
  }
};
</script>

<style scoped>
/* Estilos de componente */
</style>
