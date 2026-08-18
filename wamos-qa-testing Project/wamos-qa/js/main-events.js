
let logGoogleEvent = (eventName, eventData) => {
    try {
        gtag('event', eventName, eventData);
    } catch (error) {
        // console.log('err analytics');
    }
}

function ClickOnBtnMenu(e){
    let btnId = e.target.innerHTML;
    switch (btnId){
        case "Our fleet":
        case "Nuestra flota":
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'flota', 'idioma': lang});
            } catch (error) {
            }
        break;
        case "Services":
        case "Servicios":
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'servicios', 'idioma': lang});
            } catch (error) {
                
            }
        break;
        case "Advantages":
        case "Ventajas":
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'ventajas', 'idioma': lang});
            }
            catch (error) {
            }
        break;
        case "About us":
        case "Quiénes somos":
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'quienes-somos', 'idioma': lang});
            }
            catch (error) {
            }
        break;
        case "Contact":
        case "Contacta":
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'contacta', 'idioma': lang});
            }
            catch (error) {
            }
        break;
        case "Configurator":
        case "Configurador":
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'configurador', 'idioma': lang});
            }
            catch (error) {
            }
        break;
        case "Home":
        case "Inicio":
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'home', 'idioma': lang});
            }
            catch (error) {
            }
        break;
    }
}

function ClickOnBtnRSSMenu(e){
    let url=e.target.parentNode.dataset.href;
    let btnId=e.target.parentNode.id;
    switch (btnId){
        case "menuBtnIG":
        case "menuBtnIGimg":
            url=document.getElementById('footerBtnIG').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'instagram', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menuBtnTW":
        case "menuBtnTWimg":
            url=document.getElementById('footerBtnTW').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'twitter', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menuBtnFB":
        case "menuBtnFBimg":
            url=document.getElementById('footerBtnFB').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'facebook', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menuBtnLN":
        case "menuBtnLNimg":
            url=document.getElementById('footerBtnLN').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'linkedin', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
    }
}

function ClickOnBtnFooter(e){
    let url=e.target.dataset.href;
    let btnId=e.target.id;
    //padre de e.target
    // console.log(e.target.parentNode);

    switch (btnId){
        case "footerBtnFlota":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'flota', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtn360cabins":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': '360-cabins', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnServices":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'servicios', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnAdvantages":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'ventajas', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnConfigurator":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'configurador', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnQuienesSomos":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'quienes-somos', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnPrensa":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'prensa', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnWorkWithUs":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'work-with-us', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnContacta":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'contacta', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnAreaPrivada":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'area-privada', 'idioma': lang});

            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "footerBtnLegal":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'privacidad', 'idioma': lang});

            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "footerBtnCookies":
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'cookies', 'idioma': lang});

            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "footerBtnIG":
        case "footerBtnIGimg":
            url=document.getElementById('footerBtnIG').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'instagram', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menuBtnIG":
        case "menuBtnIGimg":
            url=document.getElementById('footerBtnIG').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'instagram', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "footerBtnTW":
        case "footerBtnTWimg":
            url=document.getElementById('footerBtnTW').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'twitter', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menuBtnTW":
        case "menuBtnTWimg":
            url=document.getElementById('footerBtnTW').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'twitter', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "footerBtnFB":
        case "footerBtnFBimg":
            url=document.getElementById('footerBtnFB').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'facebook', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menuBtnFB":
        case "menuBtnFBimg":
            url=document.getElementById('footerBtnFB').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'facebook', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "footerBtnLN":
        case "footerBtnLNimg":
            url=document.getElementById('footerBtnLN').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'footer', 'accion': 'click', 'valor': 'linkedin', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menuBtnLN":
        case "menuBtnLNimg":
            url=document.getElementById('footerBtnLN').dataset.href;
            try {
                logGoogleEvent('interaccion', {'pagina': 'menu', 'accion': 'click', 'valor': 'linkedin', 'idioma': lang});
            } catch (error) {
                
            }
            window.open(url, "_blank");
        break;
        case "menu-lang-en":
        case "menu-lang-en-mov":
        case "menu-lang-en-li":
        case "menu-lang-en-mov-li":
            try {
                logGoogleEvent('interaccion', {'pagina': 'header', 'accion': 'click', 'valor': 'en', 'idioma': pagina.idioma});
            } catch (error) {
                
            }
            window.location.href = url;
        break;
        case "menu-lang-es":
        case "menu-lang-es-mov":
        case "menu-lang-es-li":
        case "menu-lang-es-mov-li":
            try {
                logGoogleEvent('interaccion', {'pagina': 'header', 'accion': 'click', 'valor': 'es', 'idioma': pagina.idioma});
            } catch (error) {
                
            }
            window.location.href = url;
        break;
    }

}