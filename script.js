
const delay = ms => new Promise(res => setTimeout(res, ms));

async function passarCapa(capa) {
    if (capa.classList.contains('virada')) {
        gsap.to(capa, { rotationY: 0, duration: 2 })
        await delay(800)
        capa.classList.remove('virada')
    } else {
        gsap.to(capa, { rotationY: -180, duration: 2 })
        await delay(800)
        capa.classList.add('virada')
    }
}

async function passarUltimaCapa(capa) {
    if (capa.classList.contains('virada')) {
        gsap.to(capa, { rotationY: 0, duration: 2, translateZ: 390 })
        await delay(800)
        capa.classList.remove('virada')
    } else {
        gsap.to(capa, { rotationY: -180, duration: 2, translateZ: 402 })
        await delay(800)
        capa.classList.add('virada')
    }
}

async function passarFolha(folha) {
    if (folha.classList.contains('virada')) {
        let folhas = document.getElementsByClassName('folha').length;
        let folhasViradas = document.getElementsByClassName('folha virada').length;
        let folhasPraVirar = folhas - folhasViradas;
        gsap.to(document.getElementsByClassName('folha')[folhasPraVirar], { rotationY: 0, duration: 2, translateZ: 395 })
        await delay(800)
        document.getElementsByClassName('folha')[folhasPraVirar].classList.remove('virada')
    } else {
        gsap.to(folha, { rotationY: -180, duration: 2, translateZ: 401 })
        await delay(800)
        folha.classList.add('virada')
    }
}

