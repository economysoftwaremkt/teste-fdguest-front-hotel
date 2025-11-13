<template >
<div>
<div id="pdfsol" style="max-width: 17cm!important;"> 
                <div class="card">
                <div class="card-header">
                    <h4 class="card-title">{{$t('sols.solicitacao')}} # {{solicitacao.idhotlinesolicitacoes}}</h4>
                    <!-- <div style="font-size: 1rem!important;" class="text-center">{{formatarData(solicitacao.datasolicitacao)}}</div> -->
                    <strong>
                        <span class="os-interna" v-if="solicitacao.interna">OS Interna</span>
                    </strong>
                    </div>
                </div>
                <div class="card-body">
                    <div class="form-row">
                        <div class="form-group col-md-4">
                            <label>{{$t('sols.setor')}}</label>
                            <input :value="solicitacao.deschotlinesetor" readonly
                                type="text" class="form-control" style="font-weight: bold; max-width: 150px;">
                        </div>
                        <div class="form-group col-md-4">
                            <label>{{$t('sols.tipo')}}</label>
                            <input :value="solicitacao.tipo" readonly
                                type="text" class="form-control" style="font-weight: bold; max-width: 150px;">
                        </div>
                        <!--Novo campo ini-->
                        <div class="form-group col-md-4">
                            <label>{{$t('sols.local')}}</label>
                            <input :value="solicitacao.localizacao" readonly
                                type="text" class="form-control" style="font-weight: bold; max-width: 150px;">
                        </div>
                        <!--Novo campo fim-->

                    </div>
                    <div class="form-row">
                        <div class="form-group col-md-4">
                            <label>{{$t('sols.nome')}}</label>
                            <input :value="solicitacao.nome + ' ' + solicitacao.sobrenome" readonly
                                type="text" class="form-control" style="font-weight: bold; max-width: 150px;">
                        </div>
                        <div class="form-group col-md-4">
                            <label>{{$t('sols.uh')}}</label>
                            <input v-model="solicitacao.coduh" readonly
                                type="text" class="form-control" style="font-weight: bold; max-width: 150px;">
                        </div>
                        <div class="form-group col-md-4">
                            <label>{{$t('sols.reserva')}}</label>
                            <input v-model="solicitacao.numreserva" readonly
                                type="text" class="form-control" style="font-weight: bold; max-width: 150px;">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group col-md-12">
                            <label>{{$t('sols.descricao')}}</label>
                            <textarea rows="3" readonly class="form-control es-sol-text" style="resize : none;"
                                v-model="solicitacao.textohotlinesolicitacoes">
                            </textarea>
                        </div>
                    </div>
                    <div class="form-row" v-if="solicitacao.interna">
                        <div class="form-group col-md-3">
                            <label>{{$t('sols.prioridade')}}</label>
                            <select disabled class="form-control" v-model="solicitacao.idprioridade" style="max-width: 150px;">
                                <template v-if="prioridades && prioridades.length > 0">
                                    <option v-for="prioridade in prioridades" v-bind:key="prioridade.idprioridade"
                                        :value="prioridade.idprioridade"
                                        :selected="solicitacao.idprioridade==prioridade.idprioridade">{{prioridade.descricao}}
                                    </option>
                                </template>
                            </select>
                        </div>
                        <div class="form-group col-md-3">
                            <label>{{$t('sols.responsavel')}}</label>
                            <select disabled class="form-control" v-model="solicitacao.idresponsavel" style="max-width: 150px;">
                                <template v-if="responsaveis && responsaveis.length > 0">
                                    <option v-for="responsavel in responsaveis" v-bind:key="responsavel.idusuario"
                                        :value="responsavel.idusuario"
                                        :selected="solicitacao.idresponsavel==responsavel.idusuario">{{responsavel.nome}}
                                    </option>
                                </template>
                            </select>
                        </div>
                        <div class="form-group col-md-3">
                            <label>Localização</label>
                            <select disabled class="form-control" v-model="solicitacao.idlocalatendimento" style="max-width: 150px;">
                                <template v-if="locaisAtendimento && locaisAtendimento.length > 0">
                                    <option v-for="local in locaisAtendimento" v-bind:key="local.idlocalatendimento"
                                        :value="local.idlocalatendimento"
                                        :selected="solicitacao.idlocalatendimento==local.idlocalatendimento">{{local.descricao}}
                                    </option>
                                </template>
                            </select>
                        </div>
                        <div class="form-group col-md-3">
                            <div class="custom-control custom-switch">
                                <label class="px-2 ponteiro" :for="`item-switch-${solicitacao.idhotlinesolicitacoes}`" >
                                    {{$t('sols.manutencaoexterna')}}</label>
                                <input disabled type="checkbox" name="horario" class="ponteiro" 
                                    :id="`item-switch-${solicitacao.idhotlinesolicitacoes}`"  
                                    v-model="solicitacao.manutencaoexterna"
                                >
                            </div>                                    
                        </div>
                    </div>                    
                    <template v-if="solicitacao.idstatus == 6">
                        <div class="form-row">
                            <label>{{$t('sols.motivo')}}</label>
                            <div class="form-group col-md-12">
                                <input v-model="solicitacao.textocancelamento" readonly
                                    type="text" class="form-control">
                            </div>
                        </div>
                    </template>
                    <template>
                            <!-- Assinatura -->
                            <div class="form-group col-sm-12 text-center">
                                <img v-if="dados.imgassinatura.length > 0" :src="'data:image/png;base64,'+dados.imgassinatura" 
                                    :id="'imgAss_'+solicitacao.idhotlinesolicitacoes"
                                    width="200px" height="auto"
                                />
                                <img v-if="dados.imgdocumento.length > 0" :src="dados.imgdocumento" 
                                    :id="'imgAss_'+solicitacao.idhotlinesolicitacoes"
                                    width="200px" height="auto"
                                />                                
                            </div>
                        <div id="pedido-solicitacao" class="form-row"
                            style="display:none;width:100%;"
                        >
                            
                            <!-- Assinatura -->
                            <div class="form-group col-sm-12 text-center">
                                <img v-if="dados.imgassinatura.length > 0" :src="'data:image/jpeg;base64,/'+dados.imgassinatura" 
                                    :id="'imgAss_'+solicitacao.idhotlinesolicitacoes"
                                    width="200px" height="auto"
                                />
                            </div>
                        </div>
                    </template>
                </div>
                <div v-for="campo in dados.camposadicionais.campos" :key="campo.id" class="m-2 text-center" style="flex-direction:row!important;">
					<input type="text" class="m-2" style="width: 40%!important;" v-model="campo.texto" readonly> <input type="text" class="m-2" style="width: 40%!important;" v-model="campo.valor" readonly>
				</div>	
    </div>
        <button class="btn-success btn ml-2" @click="makePDF()">PDF</button>
    </div>
</template>
<script>
import axios from 'axios'
import CONSTANTS from '../constants'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'


import moment from 'moment'

export default {
    name : 'VueHtml2pdf2',
    data() {
        return {
            solicitacao : {},
            setores: [],
            produtos : [],
            //campos : [],
            idhotlinesolicitacoes : 0,
            headers: {},
            tipossolicitacao: [],
            statusList: [
                {id: 1, descricao: this.$t('sols.pendente')},
                {id: 2, descricao: this.$t('sols.ematendimento')},
                {id: 3, descricao: this.$t('sols.atendida')},
                {id: 4, descricao: this.$t('sols.naoatendida')},
                {id: 5, descricao: this.$t('sols.contestada')},
                {id: 6, descricao: this.$t('sols.cancelada')},
            ],
            status: {
                "1" : this.$t('sols.pendente'),
                "2" : this.$t('sols.ematendimento'),
                "3" : this.$t('sols.atendida'),
                "4" : this.$t('sols.naoatendida'),
                "5" : this.$t('sols.contestada'),
                "6" : this.$t('sols.cancelada')
            },    
            responsaveis: [],
            locaisAtendimento: [],
            prioridades: this.$t('sols.prioridades'),
            dados : {},	
            imagemSrc : ''
        }
    },
    comments :{
    },
    methods : {
        makePDF(){
            window.html2canvas = html2canvas
            var doc = new jsPDF("p", "pt", "a4")
            doc.html(document.querySelector("#pdfsol"), {
                callback: function(pdf){
                    pdf.save("FDGuest.pdf")
                }
            })
        },
        carregarLocaisAtendimento() {
           var  params = {
                "idioma" : this.$i18n.locale,
                "idhotel": this.$store.getters.GetLoginInfo.idhotel
            }
            axios.post(CONSTANTS.API_URL + '/fdguest/localatendimento/select',
                    params, { headers:this.headers}).then(response => {
                if(response.status == 200) {
                    this.locaisAtendimento = response.data.dados
                }
            })
        },        
        loadResponsaveis() {
            var searchParams = {
                idioma: this.$i18n.locale,
                idhotel: this.$store.getters.GetLoginInfo.idhotel,
				page: 1,
                pagesize: 1000,
            }
            axios.post(CONSTANTS.API_URL + '/fdguest/usuarios/tecnicos', searchParams
                , { headers: this.headers })
            .then(response => {
                try {
                    if (response.status == 200) {
                        if (response.data.dados) {
                            this.responsaveis = response.data.dados;
                        }
                    } else {
                        console.log('Erro:'+ JSON.stringify(response));
                    }
                }
                catch(e) {
                    console.log(e);
                }
            }).catch((err) => {
                console.log({ err_menu: err });
            });
        },
        formatarData(aDate) {
            return moment(aDate).locale(this.$i18n.locale).format('lll');
        },
        hideTexts(id) {
            var obj = document.getElementById('At_'+id);
            if (obj) obj.style.display='none'
            obj = document.getElementById('At_Produtos_'+id);
            if (obj) obj.style.display='none'
            obj = document.getElementById('Em_At_Produtos_'+id);
            if (obj) obj.style.display='none'
            obj = document.getElementById('Em_At_'+id);
            if (obj) obj.style.display='none'
            obj = document.getElementById('Cancel_'+id);
            if (obj) obj.style.display='none'
        },        



        async loadSolicitacao() {
            const urlParams = new URLSearchParams(window.location.search);

            var  params = {
                idioma: this.$i18n.locale,
                idhotel: this.$store.getters.GetLoginInfo.idhotel,
                usuario: this.$store.getters.GetLoginInfo.idusuario,
                idhotlinesolicitacoes: urlParams.get('sol')
            }
            // console.log(JSON.stringify(params))
            await axios.post(CONSTANTS.API_URL + '/fdguest/hotlinesolicitacoes/select',
                    params, { headers:this.headers})
            .then(response => {
                if(response.status == 200) {
                    if (response.data.dados.length > 0) {
                        this.solicitacao = response.data.dados[0]

                    } else {
                        console.log('Solicitação inválida:'+this.idhotlinesolicitacoes)
                    }
                } else {
                    console.log(JSON.stringify(response))
                }
            })
        },
		async loadDadosAssinar(){
			const urlParams = new URLSearchParams(window.location.search);

			var  params = {
                idhotlinesolicitacoes : urlParams.get('sol'),
                idhotlinesolicitacoesassinatura : this.idhotlinesolicitacoesassinatura = urlParams.get('k')
            }

			await axios.post(CONSTANTS.API_URL + '/fdguest/hotlinesolicitacoes/assinatura/listardadosassinar',
                params, { headers:this.headers})
            .then(response => {
				if(response.status == 200){
					this.dados = response.data[0]
					//alert(JSON.stringify(this.dados))
				}else{
					alert('Impressao invalida para assinatura')
					window.location.href = '/'
				}
			}) ///fdguest/hotlinesolicitacoes/assinatura/listardadosassinar
		},        
        loadUrlParams(){
            const urlParams = new URLSearchParams(window.location.search);
            this.idhotlinesolicitacoes = urlParams.get('sol');
            this.idhotlinesolicitacoesassinatura = urlParams.get('k');
            this.headers = {'x-access-token' : urlParams.get('t')}
        }

    },
    mounted(){
        this.loadUrlParams()
        this.loadDadosAssinar()
        //this.loadResponsaveis();
        //this.carregarLocaisAtendimento();
        this.loadSolicitacao()
        
    }
}
</script>