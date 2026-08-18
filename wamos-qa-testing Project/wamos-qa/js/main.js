
let control = true;
let is_mobile = (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))
const getInd = (elem) => Array.from(elem.parentNode.children).indexOf(elem);
const getStyle = (elem) => window.getComputedStyle(elem) || elem.currentStyle;
const em = () => parseInt(window.getComputedStyle(document.getElementsByTagName('body')[0], null).getPropertyValue('font-size')) ;

//detect languaje
let URLtext = window.location.href;
let lang = (URLtext.includes("/es/")) ? 'es' : 'en';
let page = detectPage(URLtext)

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrollToPlugin);
gsap.registerPlugin(ScrollSmoother);
gsap.config({ nullTargetWarn: false });

let smoother;
let valueSmooth = document.getElementById('plane-scroll') ? 1 : 0.5;
if( document.querySelector('.section-positions') ) valueSmooth = 0.1;

// Flag para saber si debemos crear ScrollSmoother
let skipScrollSmoother = false;

if(is_mobile){
    ScrollTrigger.config({ autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,orientationchange' })
    // NO crear ScrollSmoother en móvil para página de tours virtuales
    if(document.querySelector('.tour-virtual-container')) {
        skipScrollSmoother = true;
    }
}

// Solo crear ScrollSmoother si no estamos en la condición de skip
if(!skipScrollSmoother) {
    smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: valueSmooth,
        normalizeScroll: is_mobile,      // Activo solo en móvil: intercepta touch events correctamente
        ignoreMobileResize: true,          // Evita recálculos al aparecer/desaparecer la barra de dirección
    })

    // En la HOME: pausar ScrollSmoother hasta que la intro del avión termine.
    // handler_scrollPlane.js llamará a smoother.paused(false) en initSequenceI().
    if(document.getElementById('plane-scroll')) {
        smoother.paused(true);
    }
} else {
    // Asegurar que body sea scrollable cuando no usamos ScrollSmoother
    // (CSS tiene body { overflow: hidden } para ScrollSmoother, hay que sobreescribirlo)
    setTimeout(() => {
        document.body.style.overflow = 'auto';
    }, 100);
}

// Exponer smoother en window para que otros scripts (handler_scrollPlane, header-video)
// puedan pausarlo/despausarlo sin hacks de overflow.
window.smoother = smoother;

let footer_tl=null
var gsap_footer = () => {
    if (footer_tl) {
        footer_tl.kill();
    }
    let starting = '35% bottom', ending = '95% bottom';

    //FOOTER CONFIGURADOR PASO 5
    if (document.getElementById('container_end') && document.getElementById('container_end').style.display=='block') {
        starting = '0% bottom', ending = '20% bottom';
        if (document.querySelector(".footer .wrapper").offsetHeight>window.innerHeight) {
            //FOOTER-MOBILE
            document.querySelector(".footer__control").style.height = document.querySelector(".footer .wrapper").offsetHeight+100+'px';
        }
    //FOOTER-MOBILE
    }else{
        if(document.querySelector(".footer .wrapper").offsetHeight>window.innerHeight){
            document.querySelector(".footer__control").style.height = document.querySelector(".footer .wrapper").offsetHeight+'px';
            starting = '0% bottom',
            ending = '20% bottom'
        }
    }
    // console.log('START:',starting,'END:',ending);

    footer_tl = gsap.timeline({paused: true,})
    .fromTo(document.querySelector(".footer"), 
        {y: '100%'}, {y: '0%', duration:50, ease: 'power1.inOut', delay: 0.0001})
    .fromTo(document.querySelector(".footer__logo"), 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'power0', delay: -.66})
    .fromTo(document.querySelector(".footer__ul:nth-of-type(1)"), 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'power0', delay: -.66})
    .fromTo(document.querySelector(".footer__ul:nth-of-type(2)"), 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'power0', delay: -.66})
    .fromTo(document.querySelector(".footer__ul:nth-of-type(3)"), 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'power0', delay: -.66})
    .fromTo(document.querySelector(".footer__rrss"), 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'power0', delay: -.66})

    ScrollTrigger.create({
        animation: footer_tl,
        trigger: '.footer__control',
        start: starting,
        end: ending,
        scrub: 2,
        // markers: true,
        // refreshPriority: 1, //Agregar este parámetro
        onEnter : () => {
            document.querySelector(".footer .wrapper").style.minHeight = window.innerHeight - document.querySelector(".header").offsetHeight+'px';
        } 
    });
    
}

var gsap_refresh = () => {
    ScrollTrigger.refresh();
}

var gsap_card_section = () => {

    // if(control) console.log('gsap_card_section');

    // let starting = "=+600 95%", ending = "=+900 15%"; //center bottom
    let starting = "center 95%", ending = "bottom top"; //center bottom
    if (document.getElementById('hotspotsWrap')) {
        starting = "=+600 95%", ending = "=+900 15%";
    }
    if(is_mobile){ starting = "top 85%"; ending = "bottom 0%"}

    document.querySelectorAll('.card--section').forEach((elem,index) => {
        const add_delay = (window.innerWidth <= 768) ? 0 : getInd(elem);
        let card_tl = gsap.timeline({
            paused: true,
        })
        .fromTo(elem.querySelector(".card__title"), 
            {opacity: 0, x: '20%'}, {opacity: 1, x: '0', duration: .75, ease: 'expo.out' , delay: (-.1+(add_delay*.75))})
        .fromTo(elem.querySelector(".card__text"), 
            {opacity: 0, x: '20%'}, {opacity: 1, x: '0', duration: .75, ease: 'expo.out' , delay: -.45})
        .fromTo(elem.querySelector(".card__btn"), 
            {opacity: 0, x: '20%'}, {opacity: 1, x: '0', duration: 1, ease: 'expo.out' , delay: -.65})
    
        let toggleAnimation = 'play reverse play reverse';
        if(is_mobile){
            toggleAnimation = 'play none none none'
        }
        ScrollTrigger.create({
            animation: card_tl,
            trigger: elem,
            start: starting,
            end: ending,
            toggleActions: toggleAnimation,
            // markers: true,
        });
    });
}

var gsap_header_header_content = () => {
    document.querySelectorAll('.section-header-content__header').forEach((elem,index) => {
        const section_header_content__header_tl = gsap.timeline({})
        .fromTo(elem.querySelector(".section-header-content__header__title"), 
            {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 1, ease: 'expo.out', delay: 0.0001 })
        .fromTo(elem.querySelector(".t-under"), 
            {"--posX": '-5rem',"--opacY":0}, {"--posX": '0rem',"--opacY":1, duration: 1, ease: 'expo.out', delay:-0.75})
        .fromTo(elem.querySelector(".section-header-content__header__text"), 
            {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 1, ease: 'expo.out', delay: -0.75 })
        .fromTo(elem.querySelector(".section-header-content__header__img"), 
            {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 1, ease: 'expo.out', delay: -0.75 })

            let startAnimation = "top 20%"
            if(document.getElementById('headerContact')){
                startAnimation = "top 60%"
            }

            let endAnimation = 'bottom 0%'
            let toggleAnimation = 'play reverse play reverse';
            if(is_mobile){
               toggleAnimation = 'play none none none'
               startAnimation = "top 75%"
               endAnimation = "bottom 10%"
            }
        ScrollTrigger.create({
            animation: section_header_content__header_tl,
            trigger: elem,
            start: startAnimation,
            end: endAnimation,
            toggleActions: toggleAnimation,
            //markers: true
        });
    })
}

const setLineTextBox = (elem) => {
    const line = elem.querySelector('.textBox__line');
    const parent = elem.parentNode;
    const initX = getStyle(elem).getPropertyValue('--initX');
    const initY = getStyle(elem).getPropertyValue('--initY');
    const posParentX = (parent.offsetWidth * initX) / 100;
    const posParentY = (parent.offsetHeight * initY) / 100;
    const posElemIzq = elem.offsetLeft
    const posElemDcha = elem.offsetLeft + elem.offsetWidth
    const posElemX = (Math.abs(posParentX-posElemIzq)<Math.abs(posParentX-posElemDcha)) ? posElemIzq : posElemDcha ;
    const posElemY = elem.offsetTop + elem.offsetHeight
    const difX = posParentX-posElemX;
    const difY = posParentY-posElemY;
    const widthLine = Math.sqrt((difX*difX)+(difY*difY));
    const rotateLine = Math.atan2(difY,difX) * (180 / Math.PI);
    line.style.left = (Math.abs(posParentX-posElemIzq)<Math.abs(posParentX-posElemDcha)) ? '0%' : '100%' ;
    line.style.width = widthLine+'px';
    line.style.transform = 'rotate('+rotateLine+'deg)'
}

const setLineTextBox_seatsMobile = (elem) => {
    const line = elem.querySelector('.textBox__line');
    const parent = elem.parentNode;

    // Obtener el ancho total de la pantalla
    const screenWidth = window.innerWidth;

    // Calcular la posición inicial en píxeles dentro del padre usando porcentajes
    const posParentX = screenWidth / 2;

    const posElemIzq = elem.offsetLeft;
    const posElemDcha = elem.offsetLeft + elem.offsetWidth;
    const posElemX = (Math.abs(posParentX - posElemIzq) < Math.abs(posParentX - posElemDcha)) ? posElemIzq : posElemDcha;

    const posElemY = elem.offsetTop + elem.offsetHeight / 2; // Mantener la altura original centrada
    const difX = posParentX - posElemX;
    const difY = window.innerHeight / 2 - posElemY; 
    const widthLine = Math.sqrt((difX * difX) + (difY/2.2 * difY/2.2));
    const rotateLine = Math.atan2(difY, difX) * (180 / Math.PI);

    line.style.left = (Math.abs(posParentX - posElemIzq) < Math.abs(posParentX - posElemDcha)) ? '0%' : '100%';
    line.style.width = widthLine + 'px';
    line.style.transform = 'rotate(' + rotateLine + 'deg)';
}

const animateHeaderText = () => {
    const headerContainer = document.querySelector('.header-page__wrap-text');
    
    if (!headerContainer) {
        return;
    }
    
    headerContainer.style.opacity = 0;
    
    const header_text_tl_init = gsap.timeline({ paused:true,
        onStart: () => {
            document.querySelector('.header-page__wrap-text').style.opacity = 1;
        },
        onComplete: () => {

            if(!is_mobile){
                //// gsap header-page__wrap-text
                const header_text_tl_finish = gsap.timeline({paused:true})
                .to(".header-page__wrap-text__pre", 
                    {opacity: 0, duration: .33, ease: 'expo.inOut', delay: 0.0001  })
                .to(".header-page__wrap-text__btn-back", 
                    {opacity: 0, duration: 1, ease: 'expo.inOut', delay: -0.33  })
                .to(".header-page__wrap-text__title", 
                    {opacity: 0, duration: 1, ease: 'expo.inOut', delay: -0.5  })
                .to(".header-page__wrap-text .t-under", 
                    {"--opacY":0, duration: .5, ease: 'expo.inOut', delay:-0.33})
                .to(".header-page__wrap-text__text", 
                    {opacity: 0, duration: 1, ease: 'expo.inOut', delay: -0.33 })
                .to(".header-page__wrap-text__quote", 
                    {opacity: 0, duration: 1, ease: 'expo.inOut', delay: -0.33 })
                .staggerTo('.header-page__wrap-text__a',
                    1,{opacity: 0, ease: 'expo.inOut', delay: -0.33 },.15)

                const header_text_tl_finish_invert = gsap.timeline({paused:true})
                // .to(".header-page__wrap-text__a", 
                //     {opacity: 0, duration: 1, ease: 'expo.inOut', delay: 0.0001 })
                .staggerTo('.header-page__wrap-text__a',
                    .5,{opacity: 0, ease: 'expo.inOut', delay: 0.1 },-.15)
                .to(".header-page__wrap-text__quote", 
                    {opacity: 0, duration: 1, ease: 'expo.inOut', delay: -0.33 })
                .to(".header-page__wrap-text__text", 
                    {opacity: 0, duration: 1, ease: 'expo.inOut', delay: -0.33 })
                .to(".header-page__wrap-text .t-under", 
                    {"--opacY":0, duration: .5, ease: 'expo.inOut', delay: -0.33})
                .to(".header-page__wrap-text__title", 
                    {opacity: 0, duration: 2, ease: 'expo.inOut', delay: -0.5  })
                .to(".header-page__wrap-text__btn-back", 
                    {opacity: 0, duration: 2, ease: 'expo.inOut', delay: -0.5  })
                .to(".header-page__wrap-text__pre", 
                    {opacity: 0, duration: .33, ease: 'expo.inOut', delay: -0.5  });

                let point_start = "bottom 95%", point_end = "+=60%", elem_trigger = ".header-page", select_animation = header_text_tl_finish;
                if(document.querySelectorAll('.header-page--404').length > 0) point_start = "120% 95%";
                if(document.querySelectorAll('.header-page--fleet').length > 0) point_end = "+=20%";
                if(document.querySelectorAll('.header-page--video').length > 0){
                    elem_trigger = ".over_header-page"; point_start = "top 95%"; point_end = "top 50%"; select_animation = header_text_tl_finish_invert;
                } 
                if(document.querySelectorAll('.header-page--simple').length > 0) {
                    point_start = "5% top"; point_end = "+=30%" 
                }

                ScrollTrigger.create({
                    animation: select_animation,
                    trigger: elem_trigger,
                    start: point_start,
                    end: point_end,
                    // toggleActions: 'play none reverse reverse',
                    scrub: 1,
                    // markers: true,
                });
            
            }
        }
    })
    .fromTo(".header-page__wrap-text__pre", 
        {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 0.75, ease: 'expo.out', delay: 0.0001 })
    .fromTo(".header-page__wrap-text__btn-back", 
        {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 0.75, ease: 'expo.out', delay: -0.65 })
    .fromTo(".header-page__wrap-text__title", 
        {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 1, ease: 'expo.out', delay: -0.65 })
    .fromTo(".t-under", 
        {"--posX": '-5rem',"--opacY":0}, {"--posX": '0rem',"--opacY":.75, duration: 1, ease: 'expo.out', delay:-0.75})
    .fromTo(".header-page__wrap-text__text", 
        {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 1, ease: 'expo.out', delay: -0.75 })
    .fromTo(".header-page__wrap-text__quote", 
        {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 1, ease: 'expo.out', delay: -0.75 })
    .staggerFromTo('.header-page__wrap-text__a',
        1,{opacity: 0, x: '-3rem'},{opacity: 1, x: '0rem', ease: 'expo.out', delay: -0.75 },.15)
    // .fromTo(".header-page__wrap-text__a", 
    //     {opacity: 0, x: '-3rem'}, {opacity: 1, x: '0rem', duration: 1, ease: 'expo.out', delay: -0.75 })
    
    header_text_tl_init.play();

}

const setReadMore = () => {
    document.querySelectorAll('.read-more').forEach((elem,index) => {
        const button = elem.querySelector('.read-more__btn')
        const height_more = parseInt(getStyle(elem.querySelector('.read-more__text')).height);
        const height_less = height_more - parseInt(getStyle(elem.querySelector('.read-more__text__more')).height);
        ///fix height
        elem.querySelector('.read-more__text').style.height = height_less+'px' ;
         ///action button
        const readmore = (ev) => {
            ev.preventDefault();
            if(elem.querySelector('.read-more__text').style.height==height_less+'px'){
                const button = elem.querySelector(".read-more__btn");
            
                gsap.to(button,{ opacity: 0, duration:.5, onComplete: () => {
                    if(button.innerHTML.trim() == 'LEER MÁS') button.innerHTML = 'LEER MENOS';
                    if(button.innerHTML.trim() == 'VER BIO')  button.innerHTML = 'CERRAR BIO'; 
                    if(button.innerHTML.trim() == 'READ BIO') button.innerHTML = 'CLOSE BIO';
                    if(button.innerHTML.trim() == 'READ MORE') button.innerHTML = 'READ LESS';
                    button.classList.add('less')
                    gsap.to(button,{ opacity: 1, duration:.5, delay: .33})
                }})
                ///change block p
                let read_more_tl = gsap.timeline()
                .to(elem.querySelector('.read-more__text'),
                    {height: height_more+'px', duration: 1, ease: 'expo.inOut'})
                .staggerFromTo(elem.querySelector('.read-more__text').querySelectorAll(".read-more__text__more > p"),
                    .5,{opacity: 0},{opacity: 1, delay:-.35, ease: 'ease.inOut'},.15)

            }else{
                ///change button
                const button = elem.querySelector(".read-more__btn");
                gsap.to(button,{ opacity: 0, duration:.5, onComplete: () => {
                    if(button.innerHTML.trim() == 'LEER MENOS') button.innerHTML = 'LEER MÁS';
                    if(button.innerHTML.trim() == 'CERRAR BIO') button.innerHTML = 'VER BIO';
                    if(button.innerHTML.trim() == 'CLOSE BIO') button.innerHTML = 'READ BIO'; 
                    if(button.innerHTML.trim() == 'READ LESS') button.innerHTML = 'READ MORE';
                    button.classList.remove('less')
                    gsap.to(button,{ opacity: 1, duration:.5, delay: .33})
                }})
                ///change block p
                let read_more_tl = gsap.timeline()
                .staggerFromTo(elem.querySelector('.read-more__text').querySelectorAll(".read-more__text__more > p"),
                    .5,{opacity: 1},{opacity: 0, delay:0.0001, ease: 'ease.inOut'},.15)
                .to(elem.querySelector('.read-more__text'),
                    {height: height_less+'px', duration: 1, ease: 'expo.inOut', delay: -.45})
            }
        }
        button.onclick = readmore
    })
}

let popup_tl = null;
const modal_popup = () => {
    popup_tl = gsap.timeline({ paused: true })
    .set('.modal--popup', {display: 'flex'})
    .fromTo('.modal__back', 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'expo.inOut' , delay: 0.0001})
    .fromTo('.modal--popup .popup',
        {opacity: 0, y: '50%'}, {opacity: 1, y: '0%', duration: 1, ease: 'expo.inOut' , delay: -.75})
    .staggerFromTo('.modal--popup .popup > *',
        .33,{opacity: 0, y: '15%'},{opacity: 1, y: '0%', delay:-.5, ease: 'ease.inOut'},.15)
    ////popup__close
    document.querySelector('.popup__close').addEventListener('click',()=>{
        popup_tl.reverse()
    })

}

let popup_tl_error = null;
const modal_popup_error = () => {
    popup_tl_error = gsap.timeline({ paused: true })
    .set('.modal--popup--error', {display: 'flex'})
    .fromTo('.modal__back--error', 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'expo.inOut' , delay: 0.0001})
    .fromTo('.modal--popup--error .popup--error',
        {opacity: 0, y: '50%'}, {opacity: 1, y: '0%', duration: 1, ease: 'expo.inOut' , delay: -.75})
    .staggerFromTo('.modal--popup--error .popup--error > *',
        .33,{opacity: 0, y: '15%'},{opacity: 1, y: '0%', delay:-.5, ease: 'ease.inOut'},.15)
    ////popup__close
    document.querySelector('.popup__close--error').addEventListener('click',()=>{
        popup_tl_error.reverse()
    })

    document.querySelector('.btn_close_pop_err').addEventListener('click',(e)=>{
        e.preventDefault();
        popup_tl_error.reverse();
    })

}

let popup_tl_formOK = null;
const modal_popup_formOK = () => {
    popup_tl_formOK = gsap.timeline({ paused: true })
    .set('.modal--popup--formOK', {display: 'flex'})
    .fromTo('.modal__back--formOK', 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'expo.inOut' , delay: 0.0001})
    .fromTo('.modal--popup--formOK .popup--formOK',
        {opacity: 0, y: '50%'}, {opacity: 1, y: '0%', duration: 1, ease: 'expo.inOut' , delay: -.75})
    .staggerFromTo('.modal--popup--formOK .popup--formOK > *',
        .33,{opacity: 0, y: '15%'},{opacity: 1, y: '0%', delay:-.5, ease: 'ease.inOut'},.15)
    ////popup__close
    document.querySelector('.popup__close--formOK').addEventListener('click',()=>{
        popup_tl_formOK.reverse();
    })
    document.querySelector('.btn_close_pop_OK').addEventListener('click',(e)=>{
        e.preventDefault();
        popup_tl_formOK.reverse();
    })
   
}

let popup_tl_formKO = null;
const modal_popup_formKO = () => {
    popup_tl_formKO = gsap.timeline({ paused: true })
    .set('.modal--popup--formKO', {display: 'flex'})
    .fromTo('.modal__back--formKO', 
        {opacity: 0}, {opacity: 1, duration: 1, ease: 'expo.inOut' , delay: 0.0001})
    .fromTo('.modal--popup--formKO .popup--formKO',
        {opacity: 0, y: '50%'}, {opacity: 1, y: '0%', duration: 1, ease: 'expo.inOut' , delay: -.75})
    .staggerFromTo('.modal--popup--formKO .popup--formKO > *',
        .33,{opacity: 0, y: '15%'},{opacity: 1, y: '0%', delay:-.5, ease: 'ease.inOut'},.15)
    ////popup__close
    document.querySelector('.popup__close--formKO').addEventListener('click',()=>{
        popup_tl_formKO.reverse()
    })

    document.querySelector('.btn_close_pop_KO').addEventListener('click',(e)=>{
        e.preventDefault();
        popup_tl_formKO.reverse();
    })

}


const onLoad_main = () => {

    try {
        logGoogleEvent('visita', {'pagina': page, 'idioma': lang});
    }
    catch (error) {
            
    }
    if(document.querySelectorAll('.header-page--fleet').length > 0 || document.getElementById('plane-scroll')){
        if(!document.getElementById('plane-scroll')){
            gsap.to('.header',{
                backgroundColor: 'rgba(245,247,253,.8)',
                duration: .5,
                scrollTrigger:{
                    trigger: '.header-page--secuence',
                    start: 'center top',
                    toggleActions: 'play complete complete reverse',
                }
            })
        }
    }else if(document.querySelectorAll('.header-page--video').length > 0){  
        gsap.to('.header',{
            backgroundColor: 'rgba(245,247,253,.8)',
            duration: .5,
            scrollTrigger:{
                trigger: '.over_header-page',
                start: 'top top',
                toggleActions: 'play play complete reverse',
            }
        })
    }else if(document.querySelectorAll('.header-page--plane').length > 0){ 
        is_mobile ? startPoint = 'top' : startPoint = (frameCount*2)+"vh top";
        setTimeout(function(){ 
            gsap.to('.header',{
                backgroundColor: 'rgba(245,247,253,.8)',
                duration: .5,
                scrollTrigger:{
                    trigger: '.over_header-page',
                    start: startPoint,
                    toggleActions: 'play play complete reverse',
                    onEnter() {
                        document.querySelector('.header--plane').classList.remove('header--white');
                    },
                    onLeaveBack() {
                        document.querySelector('.header--plane').classList.add('header--white');
                    },
                }
            })
        },250)
    }else{
        gsap.to('.header',{
            backgroundColor: 'rgba(245,247,253,.8)',
            duration: .5,
            scrollTrigger:{
                trigger: '.header',
                start: '150px top',
                toggleActions: 'play play complete reverse',
            }
        })
    }
   
    let menu_tl = gsap.timeline({paused:true})
    .fromTo(".menu_collapse", 
        {x: '100%'}, {x: '0%', duration: .2, ease: 'expo.inOut', delay: 0.0001})
    .staggerFromTo('.menu_collapse .menu-item',
        .33,{x:'100%',opacity:0},{x: '0%',opacity:1, delay: .15, ease: 'ease.inOut'},.15)
    .fromTo(".header__rrss", 
        {y: '30%',opacity:0}, {y: '0%',opacity:1, duration: .5, ease: 'back.out', delay: 0.0001})
    .staggerFromTo('.header__rrss .header__rrss__li',
        .25,{x:'100%',opacity:0},{x: '0%',opacity:1, delay: 0, ease: 'ease.inOut'},.1)
    .staggerFromTo('.menu_collapse .header__language__li',
        .25,{x:'100%',opacity:0},{x: '0%',opacity:1, delay: 0, ease: 'ease.inOut'},.1)

    //hamburguer
    const clickMenu = () => { 
        if( document.querySelector('.hamburger').classList.contains("is-active") ){
            document.querySelector('.hamburger').classList.remove('is-active')
            menu_tl.pause()
            gsap.to(document.querySelector(".menu_collapse"),{x: '100%',duration: .2, ease: 'ease.inOut',})
        }else{
            document.querySelector('.hamburger').classList.add('is-active')
            menu_tl.restart().play();
        }
    }
    document.querySelector('.hamburger').addEventListener('click',clickMenu);
    document.querySelectorAll('.menu a.link').forEach((elem,index) => {elem.addEventListener('click',clickMenu);})

    ///pin header-page-video
    if(document.querySelectorAll('.header-page--video').length > 0 && !is_mobile){
        gsap.to('.header-page--video',{
            scrollTrigger:{
                trigger: '.header-page--video',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
                pin: true,
                pinSpacing: false,
                // markers: true,
            }
        })
    }


    ///arrow_footer link
    document.querySelector('.footer__arrow-up').onclick = (ev) => {
        ev.preventDefault();
        gsap.to(window, { scrollTo:{ y:0, autoKill: false}, duration:.5})
    }

    ///page 404
    if(document.querySelectorAll('.header-page--404').length > 0){
        gsap_footer();
        animateHeaderText();
    }

    ///modal__popup
    if(document.querySelectorAll('.modal--popup').length > 0){
        modal_popup();
    }

    ///modal__popup_error
    if(document.querySelectorAll('.modal--popup--error').length > 0){
        modal_popup_error();
    }

    ///modal__popup_formOK
    if(document.querySelectorAll('.modal--popup--formOK').length > 0){
        modal_popup_formOK();
    }

    ///modal__popup_formKO
    if(document.querySelectorAll('.modal--popup--formKO').length > 0){
        modal_popup_formKO();
    }


    


}

//--------------------------REINICIAR EL SCROLL A 0

// Desactivar la restauración automática de scroll del navegador.
// Esto evita que al navegar entre páginas el navegador restaure
// una posición de scroll antigua que rompa las animaciones GSAP.
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Scroll instantáneo a 0 al cargar (sin animación).
// Las páginas que tienen su propia lógica de carga (home con handler_scrollPlane,
// flota/ficha con header-video) ya gestionan su propio scrollTo(0,0).
window.addEventListener('load', function() {
    // Solo resetear scroll si no hay un loader de secuencia de imágenes
    // que ya gestione el scroll por su cuenta
    if (!document.getElementById('plane-scroll') && !document.getElementById('singleCanvas')) {
        window.scrollTo(0, 0);
    }
});

window.addEventListener('load', onLoad_main);

function detectPage(url){
    if(url.includes("flota") || url.includes("fleet")){
        return 'flota';
    }else if(url.includes("a330")){
        return 'matricula-seleccionada';

    }else if(url.includes("servicios") || url.includes("services")){
        return 'servicios';

    }else if(url.includes("ventajas") || url.includes("advantages")){
        return 'ventajas';

    }else if(url.includes("quienes-somos") || url.includes("about-us")){
        return 'quienes-somos';

    }else{
        return 'home'
    }
}

//Footer listeners
let btnFooter = document.getElementsByClassName('footer__li__a');
let btnRSSMenu = document.getElementsByClassName('header__rrss__li__a');
let btnMenu = document.querySelectorAll('.menu-principal a');

for (var i = 0; i < btnFooter.length; i++) {
    btnFooter[i].addEventListener('click',ClickOnBtnFooter,false);
}
for (var i = 0; i < btnRSSMenu.length; i++) {
    btnRSSMenu[i].addEventListener('click',ClickOnBtnRSSMenu,false);
}
for (var i = 0; i < btnMenu.length; i++) {
    btnMenu[i].addEventListener('click',ClickOnBtnMenu,false);
}

if(lang == "es"){
    document.getElementById('menu-lang-en').addEventListener('click',ClickOnBtnFooter,false);
    document.getElementById('menu-lang-en-mov').addEventListener('click',ClickOnBtnFooter,false);
    document.getElementById('menu-lang-en-li').addEventListener('click',ClickOnBtnFooter,false);
    document.getElementById('menu-lang-en-mov-li').addEventListener('click',ClickOnBtnFooter,false);
    
}else{
    document.getElementById('menu-lang-es').addEventListener('click',ClickOnBtnFooter,false);
    document.getElementById('menu-lang-es-mov').addEventListener('click',ClickOnBtnFooter,false);
    document.getElementById('menu-lang-es-li').addEventListener('click',ClickOnBtnFooter,false);
    document.getElementById('menu-lang-es-mov-li').addEventListener('click',ClickOnBtnFooter,false);
}



