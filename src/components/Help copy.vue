<template>
    <div class="es-help">
        <span class="material-icons icon">help</span>
    </div>
</template>

<script>
import axios from 'axios'
import CONSTANTS from '../constants'
import moment from "moment";

export default {
    data() {
        return {
            avatar: CONSTANTS.API_URL + (this.$store.getters.GetLoginInfo.avatar ? 
                this.$store.getters.GetLoginInfo.avatar : '/img/perfil/P0.png'
            ),
            // Token das chamadas ao backend
            headers: {
                'x-access-token': this.$store.getters.GetLoginInfo.token
            },
            notificacoes: [],
            sounds: CONSTANTS.SOUNDS,
            intervalId: 0,
            solsDesp: []
        }
    },
    computed: {
        initials() {
            var names = this.$store.getters.GetLoginInfo.nome.split(' ')
            var init1 = ''
            var init2 = ''
            if (names.length > 1) {
                init1 = names[0].substring(0,1)
                init2 = names[1].substring(0,1)
            } else {
                if (names.length > 0) {
                    init1 = names[0].substring(0,1)
                    init2 = names[0].substring(0,2)
                }
            }
            return init1+init2
        },
        primeiranota() {
            if (this.$store.getters.GetNotificacoes.length > 0) {
                return this.$store.getters.GetNotificacoes[0]
            } else {
                return null
            }
        }
    },
    methods: {
        registrarAtendimentoBulk() {
            var itens = []
            for (var i = 0; i < this.solsDesp.length; i++) {
                var umItem = this.solsDesp[i]
                if (umItem.selected) {
                    itens.push({
                        idhotlinesolicitacoes: umItem.idhotlinesolicitacoes,
                        dataatendimento: moment().format(),
                        textoatendimento: this.$t('sols.suasolicitacaofoiatendida'),
                        idusuario: this.$store.getters.GetLoginInfo.idusuario,
                        idstatus:  3,
				        alterado_por: this.$store.getters.GetLoginInfo.idusuario
                    })
                }
            }
            var params = {
                itens: itens
            }
            console.log(JSON.stringify(params))
            axios.post(CONSTANTS.API_URL + '/fdguest/hotlinesolicitacoes/bulk/update', params
                , {headers: this.headers}).then(response => {
                if(response.status == 200) {
                    if (itens.length == this.solsDesp.length) {
                        this.visualizarSolicitacao(this.primeiranota)
                    }
                } else {
                    console.error(JSON.stringify(response))
                }
            })
        },        
        // ticarItem(sol) {
        //     sol.selected = true;
            // var el = document.getElementById('solOK'+sol.idhotlinesolicitacoes)
            // if (el) {
            //     this.forceUpdate();
            // }
        // },
        isEven(val) {
            return (val % 2 == 0)
        },
        toggleDoc(){
            var docDialog = document.getElementById('dialog-doc')
            if (docDialog) {
                if (docDialog.style.display == 'none') {
                    docDialog.style.display = 'flex'
                } else {
                    docDialog.style.display = 'none'
                    if (!this.primeiranota.idhotlinesolicitacoes) {
                        this.registrarAtendimentoBulk();
                    }
                }
            }
        },
        logOut() {
            // liberar memória da sessão (persistedstate)
            //sessionStorage.clear();
            window.clearInterval(this.$store.getters.GetNodeIntervalId);
            this.$router.push('/');
        },
        showDoc(despertar=true) {
            var docDialog = document.getElementById('dialog-doc')
            if (docDialog) {
                if (docDialog.style.display == 'none' || docDialog.style.display == '') {
                    docDialog.style.display = 'flex'
                    this.playSound();
                    if (despertar) {
                        this.carregarSolsAcordar();
                    }
                }
            }
        },
        carregarSolsAcordar() {
            var params = {
					idhotel: this.$store.getters.GetLoginInfo.hotel.idhotel,
					idioma: this.$i18n.locale,
                    limit: this.$store.getters.GetLoginInfo.hotel.antecedencia
				}
            //console.error(`carregarSolsAcordar(): ${JSON.stringify(params)}`)
            this.solsDesp = [];
			axios.post(CONSTANTS.API_URL + '/fdguest/hotlinesolicitacoes/select/despertar', params, {headers: this.headers})
			.then(response => {
				if (response.status == 200) {
					if (response.data) {
                        //console.error(`JSON.stringify(response.data): ${JSON.stringify(response.data)}`)
                        this.solsDesp = response.data;
                        this.$forceUpdate();
					}
				} else {
					console.log(response.message)
				}
			})
			.catch((err) => {
				console.log({ err_menu: err });
			});
        },        
        playSound() {
            //var snd = new Audio("data:audio/wav;base64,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qJrx4KOQjahZxWbcZgztj2c49nKmkId44S71j0c8eV9yDK6uPRzx5X18eDvjvQ6yKo9ZSS6l//8elePK/Lf//IInrOF/FvDoADYAGBMGb7FtErm5MXMlmPAJQVgWta7Zx2go+8xJ0UiCb8LHHdftWyLJE0QIAIsI+UbXu67dZMjmgDGCGl1H+vpF4NSDckSIkk7Vd+sxEhBQMRU8j/12UIRhzSaUdQ+rQU5kGeFxm+hb1oh6pWWmv3uvmReDl0UnvtapVaIzo1jZbf/pD6ElLqSX+rUmOQNpJFa/r+sa4e/pBlAABoAAAAA3CUgShLdGIxsY7AUABPRrgCABdDuQ5GC7DqPQCgbbJUAoRSUj+NIEig0YfyWUho1VBBBA//uQZB4ABZx5zfMakeAAAAmwAAAAF5F3P0w9GtAAACfAAAAAwLhMDmAYWMgVEG1U0FIGCBgXBXAtfMH10000EEEEEECUBYln03TTTdNBDZopopYvrTTdNa325mImNg3TTPV9q3pmY0xoO6bv3r00y+IDGid/9aaaZTGMuj9mpu9Mpio1dXrr5HERTZSmqU36A3CumzN/9Robv/Xx4v9ijkSRSNLQhAWumap82WRSBUqXStV/YcS+XVLnSS+WLDroqArFkMEsAS+eWmrUzrO0oEmE40RlMZ5+ODIkAyKAGUwZ3mVKmcamcJnMW26MRPgUw6j+LkhyHGVGYjSUUKNpuJUQoOIAyDvEyG8S5yfK6dhZc0Tx1KI/gviKL6qvvFs1+bWtaz58uUNnryq6kt5RzOCkPWlVqVX2a/EEBUdU1KrXLf40GoiiFXK///qpoiDXrOgqDR38JB0bw7SoL+ZB9o1RCkQjQ2CBYZKd/+VJxZRRZlqSkKiws0WFxUyCwsKiMy7hUVFhIaCrNQsKkTIsLivwKKigsj8XYlwt/WKi2N4d//uQRCSAAjURNIHpMZBGYiaQPSYyAAABLAAAAAAAACWAAAAApUF/Mg+0aohSIRobBAsMlO//Kk4soosy1JSFRYWaLC4qZBYWFRGZdwqKiwkNBVmoWFSJkWFxX4FFRQWR+LsS4W/rFRb/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////VEFHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAU291bmRib3kuZGUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMjAwNGh0dHA6Ly93d3cuc291bmRib3kuZGUAAAAAAAAAACU=");
            var index = this.$store.getters.GetLoginInfo.hotel.somalerta
            index = index?index:0
            var snd = new Audio(this.sounds[index]['value']);
            snd.play();
        },
        loadNotificacoes() {
            const params = {
                idhotel: this.$store.getters.GetLoginInfo.hotel.idhotel,
                idioma: this.$i18n.locale,
                idusuario: this.$store.getters.GetLoginInfo.idusuario,
                tipo: 'U',
                whereRaw: 'notificacao.datavisualizacao is null',
                orderby: "idnotificacao"
			}
            let tipo = this.$store.getters.GetLoginInfo.idusuariotipo;
            if (tipo == '3' || tipo == '4') {
                params.para = this.$store.getters.GetLoginInfo.idpessoa
            }

			axios.post(CONSTANTS.API_URL + '/fdguest/notificacao/select', params, {headers: this.headers})
			.then(response => {
				if (response.status == 200) {
					if (response.data) {
						this.$store.dispatch('set_Notificacoes', response.data);
                        var despertarSemSols = response.data && response.data.length > 0
                            && !response.data[0]['idhotlinesolicitacoes']
                            && this.solsDesp.length==0
                        var obj = document.getElementById('pulse')
                        if (obj && !despertarSemSols) {
                            if (response.data.length == 0) {
                                if (obj.classList.contains('pulse-css')) {
                                    obj.classList.remove('pulse-css')
                                }
                            } else {
                                if (!obj.classList.contains('pulse-css')) {
                                    obj.classList.add('pulse-css')
                                }
                            }
                        }
                        if (response.data.length > 0) {
                            if (this.$route.path != '/painel/solicitacaodetalhe') {
                                this.showDoc(true)
                            }
                        }
					}
				} else {
					console.log(response.message)
				}
			})
			.catch((err) => {
                if (err.message.includes('403')) {
                    console.log('Erro de autenticação! Direcionar para login...');
                    // sessionStorage.clear();
                    window.clearInterval(this.intervalId);
                    this.$router.push('/');
                } else {
                    console.log(JSON.stringify(err))
                }
			});
        },
        formatarData(aDate, f = 'LLL') {
            return moment(aDate).locale(this.$i18n.locale).format(f);
        },
        fecharEVisualizar(primeiranota) {
            this.toggleDoc();
            this.visualizarSolicitacao(primeiranota);
        },
        visualizarSolicitacao(nota) {
            var params = {
                "idnotificacao" : nota.idnotificacao,
                "datavisualizacao" : moment().format(),
				"alterado_por": this.$store.getters.GetLoginInfo.idusuario
            };
            //console.error(`params: ${params}`)
            axios.put(CONSTANTS.API_URL + '/fdguest/notificacao/update', params, {headers: this.headers})
            .then(response => {
                if (response.status == 200) {
                    if (response.data) {
                        // Nota visualizada recarregar lista
                        this.loadNotificacoes()
                    }
                }
            }).catch((err) => {
                console.log({ err_menu: err });
            });
            if(nota.idhotlinesolicitacoes) {
                this.$store.dispatch('set_Sol_Atual', nota.idhotlinesolicitacoes);
                // console.log(this.$route)
                if (this.$route.path == '/painel/solicitacaodetalhe') {
                    window.location.reload();
                } else {
                    this.$router.push('solicitacaodetalhe')
                }
            }
            // var link = this.GetLinkSetor(nota.idhotlinesetores);
            // if (link) {
            //     this.$router.push(link+'/'+nota.idhotlinesolicitacoes)
            // } else {
            //     this.$router.push('recepcao')
            // }
        },
        GetLinkSetor(idsetor) {
            // Percorrer os menus e submenus para encontrar a rota...
            var obj = this.$store.getters.GetRootItem
            var menu = {}
            if (obj && obj.objeto) {
                menu = JSON.parse(obj.objeto)
            }
            for (var i = 0; i < menu.children.length; i++) {
                var mi = menu.children[i]
                if (mi.idhotlinesetores == idsetor) {
                    return mi.link
                }
                if (mi.children) {
                    for (var j = 0; j < mi.children.length; j++){
                        var miChild = mi.children[j]
                        if (miChild.idhotlinesetores == idsetor) {
                            return miChild.link
                        }
                    }
                }
            }
            return null
        },
        connectSocket: function() {
            this.$socket.disconnect();
            
            this.$socket.io.opts.query.email = this.$store.getters.GetLoginInfo.email

            // Conectar a todos os setores a que o usuário tem acesso
            let setores = this.$store.getters.GetLoginInfo.setores;
            if (setores && Array.isArray(setores) && setores.length > 0) {
                let setoresStr = setores[0].idhotlinesetores;
                for (var i = 1; i < setores.length; i++) {
                    setoresStr += `,${setores[i].idhotlinesetores}`
                }
                this.$socket.io.opts.query.setores = setoresStr
            }
            
            this.$socket.connect();

            this.sockets.subscribe("NOTAUSUARIO", () => {
                this.loadNotificacoes()
            });

            this.sockets.subscribe("NOTASETOR", () => {
                this.loadNotificacoes()
            });

        } 

    },
    mounted() {
        this.connectSocket()
        this.loadNotificacoes()
    },
    beforeDestroy(){
        this.sockets.unsubscribe("NOTAUSUARIO");
        this.sockets.unsubscribe("NOTASETOR");
        window.clearInterval(this.intervalId);
        // console.error(`Fim do Tick notificação: ${new Date()}`);
    },
    created() {
        this.intervalId = window.setInterval(() => {
            if (this.$store.getters.GetNotificacoes.length > 0
                && this.$route.path != '/painel/solicitacaodetalhe') {
                this.showDoc(false);
            }
            // console.error(`Tick notificação: ${new Date()}`);
        }, 5000);
    }

}
</script>

<style>
    .notification {
        color: white;
        text-decoration: none;
        position: relative;
        display: inline-block;
        border-radius: 10px;
        cursor: pointer;
        font-size: 13pt;
    }

    .notification .badge {
        font-size: 10pt!important;
        position: absolute;
        top: -1px!important;
        right: -6px;
        padding: 5px 4px!important;
        border-radius: 50%!important;
        background-color: #ff7a01;
        color: white;
    }

    @media only screen and (max-width: 991px) {
        .notification .badge {
            font-size: 8pt!important;
            top: -3px!important;
            right: -4px!important;
    }
    .avatar-container {
        cursor: pointer;
        position: relative;
    }
    /* .avatar-container .avatar-link {
        position: relative;
    } */
    .nav-link .avatar-initials {
        position: absolute;
        font-size: 0.95rem;
        color: #ff7a01;
        text-align: center;
        align-self: center;
        left: 25%;
        top: 25%;
    }

}
.es-scroll {
    overflow: scroll;
    height: 70vh;
    overflow-x: hidden;
}
.es-alerta {
    position: relative;
}
.es-dialog {
    display: none;
    position: fixed;
    width: 70%;
    height: 70vh;
    top: 15%;
    left: 15%;
    background-color: white;
    z-index: 1000;
    border: 3px solid rgb(45, 66, 107);
    border-radius: 0.7rem;
    padding: 10px;
}
.es-dialog-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    width: 100%;
}
.es-sol-container {
    max-height: 400px;
    overflow-x: hidden;
    overflow-y: auto;    
}

.es-header {
    color: rgb(248, 222, 74);
    padding: 0.8rem;
    text-align: center;
    width: 100%;
    border-radius: 0.7rem;
    background-color: rgb(19, 64, 141);
    font-size: 1.2rem;
}
.es-carregando {
	padding: 3rem;
	padding-top: 7rem;
	padding-bottom: 7rem;
	color: orange;
	font-weight: bold;
}
.es-row {
    display: flex;
    flex-wrap: wrap;
    margin-top: 3px;
    margin-bottom: 3px;
    background-color: white;
    align-items: center;
    border-radius: 5px;
    padding: 0.3rem;
}
.es-table-header {
    width: 90%;
    padding: 0.8rem;
}
.es-table-content {
    width: 90%;
    overflow: scroll;
    height: 70vh;
    overflow-x: hidden;
}
.es-help {
    font-size: 50px;
    color: orange;
    cursor: pointer;
    padding: 0px;
    border-radius: 50%;
}
.es-help:hover {
    /* box-shadow: 2px 2px 5px 1px #ff7a01; */
    color: #ff7a01;
    font-weight: bold;
    font-size: 53px;
}
</style>