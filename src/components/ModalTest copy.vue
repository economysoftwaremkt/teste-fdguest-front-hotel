<template>
  <div class="modal fade" id="modalProdutos" tabindex="-1" role="dialog" aria-labelledby="modalLongTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-xl" role="document" style="height:70%;">
        <div class="modal-content" style="width:100%!important;">
          <div class="form-row" v-for="(item,index) in itens" :key="index">
            <div class="h1">{{item.idproduto}}</div>
            <div class="h2">{{item.descproduto}}</div>
          </div>
        </div>
    </div>
    <a id="modal-activator" data-toggle="modal" data-target="#modalProdutos"></a>
    <a id="modal-deactivator" data-dismiss="modal"></a>
  </div>
</template>
<script>
  export default {
    name: 'ModalTest',
    props: {
      items: {
        type: Array,
        required: false,
        default: () => [],
      },
      show: {
        type: Boolean,
        required: true
      }
    },
    watch: {
      show(val) {
        if (val) {
          document.getElementById('modal-activator').click();
        } else {
          document.getElementById('modal-deactivator').click();
        }
      }
    },
    methods: {
        
    }
  }
</script>
