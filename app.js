'use strick'

function criarImagem(urlImagem) {

    const galeria = document.getElementById('galeria')
    const img = document.createElement('img')
    img.src = urlImagem.url

    galeria.appendChild(img)
}

function carregarImagens() {
    const imagens = [


        {
            nome: 'Moranguinho',
            url: './img/moranguinho.jpg'
        },

        {
            nome: 'limao',
            url: 'img/gotinhaDeLimao.jpg'
        },
        {
            nome: 'Cerejinha',
            url: 'img/cerejinha.jpg'
        },

        {
            nome: 'Framboesa',
            url: 'img/frambroesa.jpg'
        },
        {
            nome: 'Laranjinha',
            url: 'img/laranjinha.jpg'
        },
        {
            nome: 'Ameixinha',
            url: 'img/ameixinha.jpg'
        },
        {
            nome: 'Amorinha',
            url: 'img/amorinha.webp'
        },
        {
            nome: 'Azedinha',
            url: 'img/azedinha.jpg'
        },

        {
            nome: 'Uvinha',
            url: 'img/uvinha.jpg'
        },


        {
            nome: 'Princesa',
            url: 'img/princesa.jpg'
        },


    ]



    // let contador = 0
    // const limite = imagens.length
    // while (contador < limite) {
    //     console.log(imagens[contador])
    //     contador++
    // }
    imagens.forEach(criarImagem)
}
carregarImagens()