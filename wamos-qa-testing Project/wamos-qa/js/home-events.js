//Eventos:
document.getElementById('button1').addEventListener('click', ClickBtn); //Ventajas desktop
document.getElementById('button2').addEventListener('click', ClickBtn); //Servicios desktop
document.getElementById('button3').addEventListener('click', ClickBtn); ///Flota desktop
document.getElementById('button4').addEventListener('click', ClickBtn); //Contacta desktop

document.getElementById('button1m').addEventListener('click', ClickBtn); //Ventajas desktop
document.getElementById('button2m').addEventListener('click', ClickBtn); //Servicios desktop
document.getElementById('button3m').addEventListener('click', ClickBtn); ///Flota desktop
document.getElementById('button4m').addEventListener('click', ClickBtn); //Contacta desktop

function ClickBtn (e) {
    e.preventDefault();
    // console.log('e = '+e.target.id);

    switch (e.target.id){
        case "button1":
            try {
                //Log click bnt ventajas dsktop
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'ventajas', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = ventajas_page;
        break;
        case "button1m":
            try {
                //Log click bnt ventajas mobile
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'ventajas', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = ventajas_page;
        break;
        case "button2":
            try {
                //Log click bnt servicios dsktop
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'servicios', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = servicio_page;
        break;
        case "button2m":
            try {
                //Log click bnt servicios mobile
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'servicios', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = servicio_page;
        break;
        case "button3":
            try {
                //Log click bnt flota dsktop
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'flota', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = flota_page;
        break;
        case "button3m":
            try {
                //Log click bnt flota mobile
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'flota', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = flota_page;
        break;
        case "button4":
            try {
                //Log click bnt contacta dsktop
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'contacta', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = contacta_page;
        break;
        case "button4m":
            try {
                //Log click bnt contacta mobile
                logGoogleEvent('interaccion', {'pagina': 'home', 'accion': 'click', 'valor': 'contacta', 'idioma': lang});
            } catch (error) {
                
            }
            window.location.href = contacta_page;
        break;
    }
}