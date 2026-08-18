let canvas;
let context;
const frameIntro = 108;//122;
const sequenceOne = [109, 1613];//[123, 1635] desde donde hasta donde es la secuencia I
const imanOne = 227; // Donde empieza el iman hacia fin secuencia I
let initIntro = false;
let initIntroComplete = false;
let allImagesLoad = false;
let initMainSequence = false;
let initScrollAnalitic = false;
let c1 = false;
let c2 = false;
let c3 = false;
let c4 = false;
let c5 = false;

const frameCount = 1282 //1203; //1148;

let PIXEL_IMG
let currentFrame
let currentFrameIntro

const IMG_URL = "https://d3v4szhk8xizev.cloudfront.net/img/hm/";

const SIZES = {
    width: window.innerWidth,
    height: window.innerHeight
}

//INICIALIZA LA VARIABLE PARA SABER EN QUE DISPOSITIVO Y RESOLUCION ESTAMOS

let initResolution;
if (isMobile()) {
    // console.log("-------------------> [ MOBILE ]");
    if (SIZES.width > 480 && SIZES.height > 480) {
        // console.log("------------------> [[ TABLET ]]");
        initResolution = 'TABLET'
    } else {
        // console.log("-------------------------> [[ PORTRAIT ]]");
        initResolution = 'MOBILE-PORTRAIT'
    }
} else {
    // console.log("-------------------> [ ESCRITORIO ]");
    initResolution = 'DESKTOP'
    if (SIZES.width <= 500) { // NO SE PUEDE POR DEBAJO DE 500
        // console.log("-------------------------> [[ MOBILE ]]");
        initResolution = 'MOBILE'
    } else if (SIZES.width < 780) {
        // console.log("-------------------------> [[ TABLET ]]");
        initResolution = 'TABLET'
    }
}

function hideCartelasDesktop() {
    document.getElementById('section2').classList.add('opacity0');
    document.getElementById('section3').classList.add('opacity0');
    document.getElementById('section4').classList.add('opacity0');
    document.getElementById('section5').classList.add('opacity0');
}

// initResolution = 'MOBILE-LANDSCAPE'
// console.log('----- initResolution= '+initResolution);

//SETEA LA RESOLUCION DE LAS IMAGENES DEL SCROLL SEGUN SEA

const img_num = index => (index.toString().padStart(5, '0'));
if (initResolution.includes('MOBILE') || initResolution.includes('TABLET')) {
    if (initResolution.includes('MOBILE')) {
        hideCartelasDesktop();
    }
    PIXEL_IMG = 720 / 1280
    currentFrame = index => (`${IMG_URL}mo/${img_num(index)}.webp`);
    currentFrameIntro = index => (`${IMG_URL}mo/${img_num(index)}.webp`);
} else {
    PIXEL_IMG = 1240 / 698
    currentFrame = index => (`${IMG_URL}${img_num(index)}.webp`);
    currentFrameIntro = index => (`${IMG_URL}${img_num(index)}.webp`);
}

const imagesIntro = [];
const images = []
const videoPlane = { frame: 0 };
let timer;
let count = 0;
let height = 0;
let endFirst = false
let imagesCharged = false
let onScroll = false
const CANVAS_STATIC = document.getElementById("plane-static");
const CANVAS_SCROLL = document.getElementById("plane-scroll");

let progress = document.getElementById("progress");
let plane = document.getElementById('loadingPlane')
let controlChargedIntroImages = 0

// Scroll instantáneo a 0 antes de que se pinte nada.
// ScrollSmoother ya está pausado desde main.js (smoother.paused(true)),
// así que no necesitamos overflow:hidden para bloquear scroll.
window.scrollTo(0, 0);

function isMobile() {
    return (navigator.userAgent.match(/Android/i) ||
        navigator.userAgent.match(/webOS/i) ||
        navigator.userAgent.match(/iPhone/i) ||
        navigator.userAgent.match(/iPad/i) ||
        navigator.userAgent.match(/iPod/i) ||
        navigator.userAgent.match(/BlackBerry/i) ||
        navigator.userAgent.match(/Opera Mini/i) ||
        navigator.userAgent.match(/IEMobile/i) ||
        navigator.userAgent.match(/Windows Phone/i))
}


window.addEventListener("load", function () {

    //console.log('onload handler scroll plane');

    // ScrollSmoother ya está pausado desde main.js (smoother.paused(true)).
    // No necesitamos overflow:hidden — el API de ScrollSmoother bloquea
    // el scroll de forma limpia tanto en desktop (wheel) como en móvil (touch).

    // Safety: si la carga de imágenes falla, desbloquear scroll tras 30s.
    let _homePlaneScrollReleased = false;
    window._releaseHomePlaneScroll = () => {
        if (!_homePlaneScrollReleased) {
            _homePlaneScrollReleased = true;
            if (window.smoother) {
                // Resetear posición antes de despausar para evitar salto.
                // Durante la pausa, el wrapper puede acumular scroll nativo
                // (especialmente con normalizeScroll en móvil).
                window.scrollTo(0, 0);
                window.smoother.scrollTop(0);
                window.smoother.paused(false);
            }
        }
    };
    setTimeout(window._releaseHomePlaneScroll, 30000);

    context_static = CANVAS_STATIC.getContext("2d");
    context_scroll = CANVAS_SCROLL.getContext("2d");
    CANVAS_SCROLL.width = SIZES.width;
    CANVAS_SCROLL.height = SIZES.height;
    CANVAS_STATIC.width = SIZES.width;
    CANVAS_STATIC.height = SIZES.height;

    chargeImages_Intro(() => {
        chargeImages_Scroll();
    });

    // Scroll instantáneo a 0 al cargar (sin animación de 2s que bloqueaba al usuario)
    window.scrollTo(0, 0);

    gsap_footer();

});


if (!isMobile()) {
    document.getElementById('mobileWrapSections').classList.add('hidden');
}

//----------------------RESIZE FUNCTION-------------------------------
let changingResolution = false
window.addEventListener('resize', () => {
    SIZES.width = window.innerWidth
    SIZES.height = window.innerHeight
    CANVAS_STATIC.width = window.innerWidth
    CANVAS_STATIC.height = window.innerHeight
    CANVAS_SCROLL.width = window.innerWidth
    CANVAS_SCROLL.height = window.innerHeight
    if (onScroll) render()
    let actualResolution;
    if (!changingResolution) {
        if (isMobile()) {
            // console.log("-------------------> [ MOBILE ]");
            if (SIZES.width > 480 && SIZES.height > 480) {
                // console.log("------------------> [[ TABLET ]]");
                actualResolution = 'TABLET'
            } else {
                actualResolution = 'MOBILE-PORTRAIT'
            }
        } else {
            // console.log("-------------------> [ ESCRITORIO ]");
            actualResolution = 'DESKTOP'
            if (SIZES.width <= 500) { // NO SE PUEDE POR DEBAJO DE 500
                // console.log("-------------------------> [[ MOBILE ]]");
                actualResolution = 'MOBILE'
            } else if (SIZES.width < 780) {
                // console.log("-------------------------> [[ TABLET ]]");
                actualResolution = 'TABLET'
            }
        }
        if (initResolution != actualResolution) {
            changingResolution = true
            location.reload()
        }
    }
})

let percentChargeIntro = (isMobile()) ? 0.7 : 0.3;
let percentChargeMainSequence = (isMobile()) ? 1 : 0.5;
let usePercetage = 0;
let numberImagesLoading = frameIntro + (sequenceOne[1] * percentChargeIntro);
//console.log('numberImagesLoading  = '+numberImagesLoading);

function frame() {
    if (height < numberImagesLoading) {
        height++;
        usePercetage+=100/592;
        addProgressLoading(Math.round(usePercetage));
    }
    // No forzamos scrollTo(0,0) aquí — ScrollSmoother.paused(true)
    // ya impide que el usuario scrollee durante la carga.
}


//-----------------------CHARGED IMAGES INTRO------------------------

function chargeImages_Intro(callback) {
    // document.getElementById('percentageProgress').innerHTML = ''
    let promises = []
    for (let i = 0; i <= frameIntro; i++) {
        promises.push(loadImagePromise(i));
    }
    Promise.all(promises).then(function(data){
        if(callback) callback();
    })
}

function loadImagePromise(index){
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = currentFrameIntro(index);
        img.addEventListener('load', () => {
            frame();
            controlChargedIntroImages++
            resolve(img)
        });
        img.addEventListener('error', (err) => reject(err));
        imagesIntro.push(img);
    });
}

//-----------------------------------CHARGED IMG OF SCROLL------------------------------------

async function loadScrollImgLote(range, counter){
    let promises = []
    for (let i = range[0]; i <= range[1]; i++) {
        promises.push(new Promise((resolve, reject) => {
            const errorImgLoad = () => {
                counter.chargedImages++;
                reject("Error load image img number: " + counter.chargedImages);
            }

            const imgVideo = new Image();
            imgVideo.src = currentFrame(i);
            imgVideo.addEventListener('load', () => {
                counter.chargedImages++;
                frame();
                let loadIntro = sequenceOne[1] * percentChargeIntro;
                if (counter.chargedImages >= loadIntro && !initIntro) {
                    InitAnimateNow();
                }

                let startVideo = sequenceOne[1] - sequenceOne[0];
                if (counter.chargedImages >= ((startVideo * percentChargeMainSequence) - 10)) {
                    allImagesLoad = true;
                    waitAnimInit();
                }
                resolve(imgVideo)
            });
            imgVideo.onerror = errorImgLoad;
            imgVideo.onabort = errorImgLoad;
            imgVideo.onemptied = errorImgLoad;
            imgVideo.onstalled = errorImgLoad;
            imgVideo.onsuspend = errorImgLoad;
            images.push(imgVideo);
        }))
    }
    await Promise.all(promises);
}

async function chargeImages_Scroll() {
    let counter = { chargedImages: 0 }

    await loadScrollImgLote([109, 323], counter);
    await loadScrollImgLote([323, 523], counter);
    await loadScrollImgLote([523, 723], counter);
    await loadScrollImgLote([723, 923], counter);
    await loadScrollImgLote([923, 1123], counter);
    await loadScrollImgLote([1123, 1323], counter);
    await loadScrollImgLote([1323, 1523], counter);
    await loadScrollImgLote([1523, 1613], counter);
}

//------------------------------------ANIMATION INTRO VIDEO--------------------------------------

function InitAnimateNow() {
    // Acá se activaba la animación inicial, porque se cargó el 30% de la secuencia grande.
    // console.log('InitAnimateNow');
    initIntro = true;
    videoPlane.frame = 0;
    document.querySelector("#plane-static").classList.remove('hidden');
    onScroll = true
    //ANIMACION TERMINO INTRO VIDEO
    animationLine()
    //FIN ANIMACION TERMINO INTRO VIDEO
    // gsap.to(document.getElementById('modalProgress'),
    //     {
    //         y: '100%', duration: 1, ease: 'expo.inOut', delay: .5, onComplete: function () {
    //             this.targets()[0].style.display = 'none';
    //         }
    //     })
    document.getElementById('hamburger-icon').classList.remove('opacity0');
    document.getElementById('languaje-icons').classList.remove('opacity0');
    AnimateNow();

}

function AnimateNow() {
    let img = imagesIntro[count];
    let diferencia = 0
    //---------------------SCALE IMAGES TO RESIZE CANVAS----------------------
    let imgHeight = SIZES.width / PIXEL_IMG
    let imgWidth = SIZES.width
    if (imgHeight < SIZES.height) {
        imgWidth = SIZES.height * PIXEL_IMG
        imgHeight = SIZES.height
        diferencia = (SIZES.width / 2) - imgWidth / 2
    }
    context_static.drawImage(img, diferencia, 0, imgWidth, imgHeight);
    count++;
    if (count < frameIntro) {
        timer = setTimeout(AnimateNow, 100);
    }
    if (count == frameIntro) {
        render()
        CANVAS_STATIC.style.opacity = 0
        CANVAS_SCROLL.style.opacity = 1
        //Activa scroll home al terminar la animación incial

        initIntroComplete = true;
        if (allImagesLoad) {
            // console.log('llamo a initSequenceI desde AnimateNow');
            initSequenceI();
        }
    }
}

function waitAnimInit() {
    if (initIntroComplete && !initMainSequence) {
        // console.log('Entro a if waitAnimInit');
        initSequenceI();
    }
}

//--------------SISTEM SCROLL VIDEO RENDER---------------------------
let firstTime = true
function initSequenceI() {
    initMainSequence = true;
    // console.log('initSequenceI');

    // Desbloquear scroll: despausar ScrollSmoother (forma correcta via API)
    if (window._releaseHomePlaneScroll) {
        window._releaseHomePlaneScroll();
    } else if (window.smoother) {
        window.scrollTo(0, 0);
        window.smoother.scrollTop(0);
        window.smoother.paused(false);
    }

    document.querySelector("#init-scroll").classList.remove('hidden');

    // Ocultar indicador de scroll cuando el usuario hace scroll suficiente.
    // Usamos addEventListener en vez de window.onscroll para no sobreescribir otros handlers.
    window.addEventListener('scroll', function _hideScrollIndicator() {
        if (window.pageYOffset >= 1176) {
            document.querySelector("#scroll-p").classList.add('noOpacity');
            setTimeout(() => {
                document.querySelector("#scroll-p").classList.add('hidden');
            }, 1600);
            // Eliminarse a sí mismo: solo necesita ejecutarse una vez
            window.removeEventListener('scroll', _hideScrollIndicator);
        }
    });

    gsap.to(videoPlane, {
        frame: sequenceOne[1] - 1, //hasta acá lo va a animar - desde el frame inicial a este, dividiendo el total de frames en scroll. 
        snap: "frame",
        ease: "none",
        scrollTrigger: {
            scrub: 0.5,
        },
        onUpdate: render
    });
}

function render() {
    try {
        //Log activación de scrollitelling
        if (!initScrollAnalitic) {
            // console.log('Log activación de scrollitelling');
            logGoogleEvent('interaccion', { 'pagina': 'home', 'accion': 'cartela', 'valor': 0, 'idioma': lang });
        }
        initScrollAnalitic = true;
    } catch (error) {

    }
    let diferencia = 0
    if (videoPlane.frame < images.length) {
        //---------------------SCALE IMAGES TO RESIZE CANVAS----------------------
        let imgHeight = SIZES.width / PIXEL_IMG
        let imgWidth = SIZES.width
        if (imgHeight < SIZES.height) {
            imgWidth = SIZES.height * PIXEL_IMG
            imgHeight = SIZES.height
            diferencia = (SIZES.width / 2) - imgWidth / 2
        }
        try {
            context_scroll.drawImage(images[videoPlane.frame], diferencia, 0, imgWidth, imgHeight);
        } catch (error) {
            // console.log('------------------------>ERROR_IMG_RENDER');
        }

        //image, coordenadaX de imagen, coordenadaY de imagen, width de imagen, heigth de imagen, coordenadaX de canvas, coordenadaY de canvas, width canvas, heigth canvas
    }
    handlerCartelasMobile(videoPlane.frame);
    logCartelas(videoPlane.frame);


}

function logCartelas(frameVideo) {
    //console.log('fv = '+ frameVideo);

    if (frameVideo > 166 && !c1) {
        // console.log('caretla 1 fin = ');
        try {
            //Log fin escena 1 hangar
            logGoogleEvent('interaccion', { 'pagina': 'home', 'accion': 'cartela', 'valor': 1, 'idioma': lang });
            c1 = true;
        } catch (error) {

        }
    }

    if (frameVideo > 384 && !c2) {
        // console.log('caretla 2 fin = ');
        try {
            //Log fin escena 2  - salida del angar
            logGoogleEvent('interaccion', { 'pagina': 'home', 'accion': 'cartela', 'valor': 2, 'idioma': lang });
            c2 = true;
        } catch (error) {

        }
    }

    if (frameVideo > 539 && !c3) {
        // console.log('caretla 3 fin = ');
        try {
            //Log fin escena 3 - levanta vuelo
            logGoogleEvent('interaccion', { 'pagina': 'home', 'accion': 'cartela', 'valor': 3, 'idioma': lang });
            c3 = true;
        } catch (error) {

        }
    }

    if (frameVideo > 706 && !c4) {
        // console.log('caretla 4 fin = ');
        try {
            //Log fin escena 4 - llega al cielo 
            logGoogleEvent('interaccion', { 'pagina': 'home', 'accion': 'cartela', 'valor': 4, 'idioma': lang });
            c4 = true;
        } catch (error) {

        }
    }

    if (frameVideo > 1472 && !c5) {
        // console.log('caretla 5 fin = ');
        try {
            //Log fin cartela 5  - 
            logGoogleEvent('interaccion', { 'pagina': 'home', 'accion': 'cartela', 'valor': 5, 'idioma': lang });
            c5 = true;
        } catch (error) {

        }
    }



}


function handlerCartelasMobile(frameVideo) {

    if (!isMobile) return;

    // console.log('fv = '+ frameVideo);

    //MOBILE CARTELA 1
    // onEnter
    if (frameVideo > 393 && frameVideo < 410) {
        document.getElementById('section2m').classList.add('mov_op1_mt-0')

    }
    // onEnterBack
    if (frameVideo < 393) {
        document.getElementById('section2m').classList.remove('mov_op1_mt-0')
    }

    //onLeave
    if (frameVideo > 450 && frameVideo < 520) {
        document.getElementById('section2m').classList.add('mov_op1_mt--30')
    }

    //onLeaveBack
    if (frameVideo < 450) {
        document.getElementById('section2m').classList.remove('mov_op1_mt--30')
    }

    //MOBILE CARTELA 2
    // onEnter
    if (frameVideo > 586 && frameVideo < 596) {
        document.getElementById('section3m').classList.add('mov_op1_mt-0')

    }
    // onEnterBack
    if (frameVideo < 586) {
        document.getElementById('section3m').classList.remove('mov_op1_mt-0')
    }

    //onLeave
    if (frameVideo > 680 && frameVideo < 690) {
        document.getElementById('section3m').classList.add('mov_op1_mt--30')
    }

    //onLeaveBack
    if (frameVideo < 680) {
        document.getElementById('section3m').classList.remove('hidden')
        document.getElementById('section3m').classList.remove('mov_op1_mt--30')
    }
    //Hide element & show next
    if (frameVideo < 750) {
        document.getElementById('section2m').classList.remove('hidden')
        document.getElementById('section3m').classList.remove('hidden')
        document.getElementById('section4m').classList.add('hidden')
        document.getElementById('section5m').classList.add('hidden')
    }
    //Hide element & show next
    if (frameVideo > 750) {
        document.getElementById('section2m').classList.add('hidden')
        document.getElementById('section3m').classList.add('hidden')
        document.getElementById('section4m').classList.remove('hidden')
        document.getElementById('section5m').classList.remove('hidden')
    }

    //MOBILE CARTELA 3
    // onEnter
    if (frameVideo > 806 && frameVideo < 816) {
        document.getElementById('section4m').classList.add('mov_op1_mt-0')

    }
    // onEnterBack
    if (frameVideo < 806) {
        document.getElementById('section4m').classList.remove('mov_op1_mt-0')
    }

    //onLeave
    if (frameVideo > 986 && frameVideo < 996) {
        document.getElementById('section4m').classList.add('mov_op1_mt--30')
    }

    //onLeaveBack
    if (frameVideo < 986) {
        document.getElementById('section4m').classList.remove('mov_op1_mt--30')
    }

    //MOBILE CARTELA 4
    // onEnter
    if (frameVideo > 1225 && frameVideo < 1235) {
        document.getElementById('section5m').classList.add('mov_op1_mt-0')

    }
    // onEnterBack
    if (frameVideo < 1225) {
        document.getElementById('section5m').classList.remove('mov_op1_mt-0')
    }

    //onLeave
    if (frameVideo > 1345 && frameVideo < 1355) {
        document.getElementById('section5m').classList.add('mov_op1_mt--30')
    }

    //onLeaveBack
    if (frameVideo < 1345) {
        document.getElementById('section5m').classList.remove('mov_op1_mt--30')
    }



}
