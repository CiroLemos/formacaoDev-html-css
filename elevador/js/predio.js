(function() {
    function criarTerreo() {
        const janela = document.createElement('div')
        janela.classList.add('janela')

        const terreo = document.createElement('div')
        terreo.classList.add('terreo')
        terreo.setAttribute('andar', 't')
        terreo.appendChild(janela)

        return terreo
    }

    function criarAndar(numAndar) {
        const porta = document.createElement('div')
        porta.classList.add('porta')

        const andar = document.createElement('div')
        andar.classList.add('andar')
        andar.setAttribute('andar', numAndar)
        andar.appendChild(porta)

        return andar
    }

    function criarPavimentos() {
        const elementosComAndares = document.querySelectorAll('[andares]')
        console.log(elementosComAndares)
        elementosComAndares.forEach(el => {
            const qutde = +el.getAttribute('andares')

            for(let i=qutde; i>0; i--) {
                el.appendChild(criarAndar(i))
            }

            el.appendChild(criarTerreo())
        })
    }

    criarPavimentos()


    function iniciarMovimentacao() {
        const elevador = document.querySelector('.elevador');
        elevador.setAttribute('em-movimentacao', true);
    }

    function finalizarMovimentacao() {
        const elevador = document.querySelector('.elevador');
        elevador.removeAttribute('em-movimentacao');
    }

    function emMovimentacao() {
        const elevador = document.querySelector('.elevador');
        return elevador.hasAttribute('em-movimentacao');
    }

    function getTamanhoPavimento() {
        const terreo = document.querySelector('[andar="t"]');
        return terreo.offsetHeight;
    }

    function criarElevador() {
        const poco = document.querySelector('.poco');

        const elevador = document.createElement('div');
        elevador.classList.add('elevador');
        elevador.style.height = getTamanhoPavimento();
        poco.appendChild(elevador);
    }

    function obterPosicaoAtual() {
        const elevador = document.querySelector('.elevador');
        return +elevador.style.bottom.replace(/\D/g, '')
    }

    function atualizarMostrador(texto) {
        const mostrador = document.querySelector('.mostrador');
        mostrador.innerHTML = texto
    }

    function iniciarComando(comando) {
        const botao = document.querySelector(`[destino="${comando}"]`);
        botao.classList.add('destaque');
    }

    function finalizarComando(comando) {
        const botao = document.querySelector(`[destino="${comando}"]`);
        botao.classList.remove('destaque');
    }

    function moverElevadorPara(andar) {

        if(emMovimentacao()) return;

        iniciarMovimentacao()
        iniciarComando(andar);
        const numero = andar === 't' ? 0 : +andar;
        const elevador = document.querySelector('.elevador');

        const posicaoInicial = obterPosicaoAtual();
        const posicaoFinal = numero * getTamanhoPavimento();
        const subindo = posicaoFinal > posicaoInicial

        atualizarMostrador(subindo ? 'Subindo' : 'Descendo');

        let temporizador = setInterval(() => {
            const novaPosicao = obterPosicaoAtual() + (subindo ? 10 : -10);
            const terminou = subindo ? novaPosicao >= posicaoFinal : novaPosicao <= posicaoFinal;
            elevador.style.bottom = terminou ? posicaoFinal : novaPosicao;

            if(terminou) {
                clearInterval(temporizador)
                atualizarMostrador(andar === 't' ? 'Térreo' : `${andar}º Andar`)
                finalizarMovimentacao()
                finalizarComando(andar);
            }
            
        }, 30);
    }

    function aplicarControlesElevador() {
        const botoes = document.querySelectorAll('[destino');
        botoes.forEach(bt => {
            const destino = bt.getAttribute('destino');
            bt.onclick = function () {
                moverElevadorPara(destino);
            }
        })
    }

    criarElevador()
    aplicarControlesElevador();

})()
