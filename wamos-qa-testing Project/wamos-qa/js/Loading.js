
    let n_percent = 0
    function addProgressLoading(number) {
        n_percent = number 
        let percent_loading = n_percent + '%';
        if (document.querySelector('.br-preloader__plane') && n_percent <= 100) {
          document.querySelector('.br-preloader__plane').style.bottom = percent_loading;
          document.querySelector('.br-preloader__progress').style.height = percent_loading;
          document.querySelector('.br-preloader__percent').innerHTML = percent_loading;
        }
        if (n_percent == 100) {
            hideLoading()
        }
    }

    function hideLoading() {
        let containerLoader = document.querySelector('.br-preloader')
        
        if (!containerLoader) {
            // Ejecutar directamente la animación del header si no hay loader
            const headerElements = document.querySelectorAll('.header-page__wrap-text');
            
            if(headerElements.length > 0) {
                if (typeof animateHeaderText === 'function') {
                    animateHeaderText();
                }
            }
            return;
        }
        
        gsap.to(containerLoader,{
          y: '100%', 
          duration: 1, 
          ease: 'expo.inOut', 
          delay: .5,
          onComplete: function () {
            if (containerLoader) {
                containerLoader.style.display = 'none';
            }
            
            const headerElements = document.querySelectorAll('.header-page__wrap-text');
            
            if(headerElements.length > 0) {
                if (typeof animateHeaderText === 'function') {
                    animateHeaderText();
                }
            }
            }
        })
    }

    function loadingSimulate(time) {
        let n = 0
        const loadingTimer = setInterval(function(){
            n++
            if(n_percent==100) {
                hideLoading()
                clearInterval(loadingTimer);
            }
            addProgressLoading(n)
        },((time*1000)/100))
    }
