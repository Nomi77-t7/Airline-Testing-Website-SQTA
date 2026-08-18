//---------------------------------------------------VARIABLES-------------------------------------------------------

//Cartela 1
let contentFirst = document.getElementById('section1')
let lineHome01 = document.getElementById('lineHome01')
let allh1_primary = contentFirst.querySelectorAll('h1')


//Cartela 2
let contentSecond = document.getElementById('section2')
let lineHome02 = document.getElementById('lineHome02')
let txt1_second = document.getElementById('sec_2_txt_1')
let txt2_second = document.getElementById('sec_2_txt_2')
let little_title = document.getElementById('ventaja')
//let horas = document.getElementById('horas')
let horas2 = document.getElementById('horas2')
let button1 = document.getElementById('button1')

//Cartela 3
let contentThird = document.getElementById('section3')
let little_title_2 = document.getElementById('servicios')
let txt1_third = document.getElementById('sec_3_txt_1')
let txt2_third = document.getElementById('sec_3_txt_2')
let lineHome03 = document.getElementById('lineHome03')
let numAerolineas = document.getElementById('numeroAerolineas')
let button2 = document.getElementById('button2')

//Cartela 4
let contentForth = document.getElementById('section4')
let little_title_3 = document.getElementById('flota')
let txt1_forth = document.getElementById('sec_4_txt_1')
let numFlota = document.getElementById('numeroFlota')
let button3 = document.getElementById('button3')
let lineHome04 = document.getElementById('lineHome04')


//Cartela 5
let contentFive = document.getElementById('section5')
let little_title_4 = document.getElementById('contacta')
let txt1_five = document.getElementById('sec_5_txt_1')
let txt2_five = document.getElementById('sec_5_txt_2')
let txt3_five = document.getElementById('sec_5_txt_3')
let numHoras = document.getElementById('numHoras')
let numDias = document.getElementById('numDias')
let button4 = document.getElementById('button4')
let lineHome05 = document.getElementById('lineHome05')

let contentSix = document.getElementById('section6')


//ANCLAS

let textContentThird = document.getElementById('button2')

//KILLERS
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
gsap.killTweensOf(".killTweens");


//-------------------------------------- SNAP --------------------------------------------
let triggerSection02
let triggerVentajas ;
let triggerTxt1Sec2;
let triggerHours2Sec2;
let triggerTxt2Sec2;
let triggerBtnSec2;

let triggerSection03;
let triggerServicios
let triggerTxt1Sec3
let triggerNumAerolineas
let triggerTxt2Sec3
let triggerBtnSec3

let triggerSection04
let triggerFlota
let triggerTxt1Sec4
let triggerTxt1Sec4_2
let triggerNumFlota
let triggerBtnSec4

let triggerSection05
let triggerContacta
let triggerTxt1Sec5
let triggerNumHoras
let triggerTxtNumHoras
let triggerNumDias
let triggerTxtNumDias
let triggerBtnSec5




//OBSERVAR SI ANCLA ESTA EN PANTALLA

function onScreen(element) {
  const rect = element.getBoundingClientRect();
  return !(
    rect.bottom < 0 || rect.right < 0 || rect.left > window.innerWidth || rect.top > window.innerHeight
  );
}

function getScrollPosition() {
  return window.pageYOffset || window.scrollY;
}

window.addEventListener('resize', () => {
  
  if (!initResolution.includes('MOBILE')) {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });

    //reset anclas en resize
    window.removeEventListener('scroll', scrollHandler);
    setTimeout(() => {
      window.addEventListener('scroll', scrollHandler);
    }, 1500);
  }
 
});


// Set anclas inicial
if (!initResolution.includes('MOBILE')) {
  window.addEventListener('scroll', scrollHandler);
}

function scrollHandler() {
  let lastScroll = getScrollPosition()
  setTimeout(() => {
    let currentScroll = getScrollPosition()
    if (lastScroll==currentScroll) {
      if (onScreen(contentSecond)) {
        let pin = contentSecond.querySelector('.pin-spacer')
        let scrollY = contentSecond.offsetTop + (contentSecond.offsetHeight/2)+ 200;
        window.scrollTo({
          top: scrollY,
          left: 0,
          behavior: 'smooth',
        });
        
      }

      if (onScreen(textContentThird)) {
        let scrollY = contentThird.offsetTop + contentThird.offsetHeight + (contentSecond.offsetHeight/2.7);
        window.scrollTo({
          top: scrollY,
          left: 0,
          behavior: 'smooth',
        });
        
      }

      if (onScreen(contentForth)) {
        let scrollY = contentForth.offsetTop + contentForth.offsetHeight/2;
        window.scrollTo({
          top: scrollY,
          left: 0,
          behavior: 'smooth',
        });
        
      }

      if (onScreen(contentFive) || onScreen(contentSix)) {
        let scrollY = contentFive.offsetTop + contentFive.offsetHeight/1.1;
        window.scrollTo({
          top: scrollY,
          left: 0,
          behavior: 'smooth',
        });
        
      }
    }
  }, 1500);
}

//---------------ANIMACION DE LA PRIMERA CARTELA SCROLLER--------------------

function animationLine() {
    gsap.to(lineHome01,{
        width:'17%',
        duration: 2,
        ease: "power2.out",
        delay: 2,
        onComplete: ()=>
            gsap.timeline({
                scrollTrigger: {
                  trigger: contentFirst,
                  scrub: 1,
                  start: "76% 76%",
                  end: "90% 76%",
                  // pin:'.content-first',
                }
              })
              .to(lineHome01,{
                width:'0%',
                duration: 2.2,
                ease: "power1.out",
              })
              .to(allh1_primary, {
                opacity: 0,
                duration: 1.2,
                ease: "power1.out",
              }).addLabel("end")
    })
    gsap.to(allh1_primary,{
        opacity:1,
        duration: 3.0,
        delay: 2,
    })
    gsap.from(allh1_primary,{
        paddingTop:'3px',
        duration: 3.1,
        ease: "power1.out",
        delay: 2,
    })
}

//---------------ANIMACION CARTELA II --------------------

function startCartela_02() {
//PIN Y LÍNEA

triggerSection02 = ScrollTrigger.create({
  trigger: contentSecond,
  scrub: 0.5,
  start: "50% 40%", // "50% 25%"
  end: "170% 50%", // "140% 51%"
  duration: 5.5,
  pin:'.content-second',
  onEnter: ()=>{
    gsap.to('.lineHome2',{
      onStart: () => {
        lineHome02.classList.add('_widthLine-full')
        lineHome02.classList.remove('_widthLine-empty')
      },
    });
  },
  onLeave: () => {
    gsap.to('.lineHome2',{
      onStart: () => {
        lineHome02.classList.remove('_widthLine-full')
        lineHome02.classList.add('_widthLine-empty')
      },
    });
  },
  onLeaveBack: () => {
    gsap.to('.lineHome2',{
      onStart: () => {
        lineHome02.classList.remove('_widthLine-full')
        lineHome02.classList.add('_widthLine-empty')
      },
    });
  },
  onEnterBack: () => {
    gsap.to('.lineHome2',{
      onStart: () => {
        lineHome02.classList.add('_widthLine-full')
        lineHome02.classList.remove('_widthLine-empty')
      },
    });
  }
});

// TXT VENTAJAS

triggerVentajas = ScrollTrigger.create({
  trigger: little_title,
  scrub: 0.5,
  start: "bottom 15%", // "50% 25%"
  end: "+=800 5%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{;
    gsap.to('#ventaja',{
      onStart: () => {
        little_title.classList.add('siOpacity')
        little_title.classList.remove('noOpacity')
      },
    });
  },
  onLeave: () => {
    gsap.to('#ventaja',{
      onStart: () => {
        little_title.classList.remove('siOpacity')
        little_title.classList.add('noOpacity')
      },
    });
  },
  onLeaveBack: () => {
    gsap.to('#ventaja',{
      onStart: () => {
        little_title.classList.remove('siOpacity')
        little_title.classList.add('noOpacity')
      },
    });
  },
  onEnterBack: () => {
    gsap.to('#ventaja',{
      onStart: () => {
        little_title.classList.add('siOpacity')
        little_title.classList.remove('noOpacity')
      },
  });
  }
});

// TXT Listos para despegar en

 triggerTxt1Sec2 = ScrollTrigger.create({
  trigger: txt1_second,
  scrub: 0.5,
  start: "bottom 5%", // "50% 25%"
  end: "+=800 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(txt1_second,{
      onStart: () => {
        txt1_second.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to(txt1_second,{
      onStart: () => {
        txt1_second.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(txt1_second,{
      onStart: () => {
        txt1_second.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(txt1_second,{
      onStart: () => {
        txt1_second.classList.add('op1_mt-0')
      },
    });
  }

});

// TXT Horas

 triggerHours2Sec2 = ScrollTrigger.create({
    trigger: horas2,
    scrub: 0.5,
    start: "80% 10%", // "50% 25%"
    end: "+=700 20%", // "140% 51%"
    duration: 5.5,
    onEnter: ()=>{
      gsap.to('#horas2',{
        onStart: ()=>{
          horas2.classList.add('op1_mt-0')
          animateValueNumbers(horas2, 9, 3, 700)
        }
      })
    },
    onLeave: () => {
      gsap.to('#horas2',{
        onStart: ()=>{
          horas2.classList.remove('op1_mt-0')
        }
      })
    },
    onLeaveBack: () => {
      gsap.to('#horas2',{
        onStart: ()=>{
          horas2.classList.remove('op1_mt-0')
        }
      })
    },
    onEnterBack: () => {
      gsap.to('#horas2',{
        onStart: ()=>{
          horas2.classList.add('op1_mt-0')
          animateValueNumbers(horas2, 9, 3, 700)
        }
      })
    }
});

if(document.getElementById('paragrah03')){
  // TXT a cualquier lugar del mundo

 triggerTxt2Sec2 = ScrollTrigger.create({
  trigger: txt2_second,
  scrub: 0.5,
  start: "bottom 30%", // "50% 25%"
  end: "+=850 50%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(txt2_second,{
      onStart: () => {
        txt2_second.classList.add('op1_mt-30')
      },
    });
  },
  onLeave: () => {
    gsap.to(txt2_second,{
      onStart: () => {
        txt2_second.classList.remove('op1_mt-30')
      },
    });
  },
  onLeaveBack: () => {
    gsap.to(txt2_second,{
      onStart: () => {
        txt2_second.classList.remove('op1_mt-30')
      },
    });
  },
  onEnterBack: () => {
    gsap.to(txt2_second,{
      onStart: () => {
        txt2_second.classList.add('op1_mt-30')
      },
    });
  }
});

}


// Botón

 triggerBtnSec2 = ScrollTrigger.create({
  trigger: button1,
  scrub: 0.5,
  start: "bottom 30%", // "50% 25%"
  end: "+=630 30%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(button1,{
      onStart: () => {
        button1.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to(button1,{
      onStart: () => {
        button1.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(button1,{
      onStart: () => {
        button1.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(button1,{
      onStart: () => {
        button1.classList.add('op1_mt-0')
      }
    });
  }
});
}
//----------------------------ANIMACION CARTELA III ----------------------------------------------

function startCartela_03() {
//PIN Y LÍNEA

triggerSection03 = ScrollTrigger.create({
  trigger: contentThird,
  scrub: 0.5,
  start: "70% 20%", // "50% 25%"
  end: "180% 30%", // "140% 51%"
  duration: 5.5,
  pin:'.content-third',
  onEnter: ()=>{
    gsap.to('#lineHome03',{
      onStart: () => {
        lineHome03.classList.add('siOpacity')
        lineHome03.classList.remove('noOpacity')
        lineHome03.classList.add('_widthLine-full')
        lineHome03.classList.remove('_widthLine-empty')
      },
    });
  },
  onLeave: () => {
    gsap.to('#lineHome03',{
      onStart: () => {
        lineHome03.classList.remove('siOpacity')
        lineHome03.classList.add('noOpacity')
        lineHome03.classList.remove('_widthLine-full')
        lineHome03.classList.add('_widthLine-empty')
      },
    });
  },
  onLeaveBack: () => {
    gsap.to('#lineHome03',{
      onStart: () => {
        lineHome03.classList.remove('siOpacity')
        lineHome03.classList.add('noOpacity')
        lineHome03.classList.remove('_widthLine-full')
        lineHome03.classList.add('_widthLine-empty')
      },
    });
  },
  onEnterBack: () => {
    gsap.to('#lineHome03',{
      onStart: () => {
        lineHome03.classList.add('siOpacity')
        lineHome03.classList.remove('noOpacity')
        lineHome03.classList.add('_widthLine-full')
        lineHome03.classList.remove('_widthLine-empty')
      },
    });
  }
});

//TXT SERVICIOS

triggerServicios = ScrollTrigger.create({
  trigger: little_title_2,
  scrub: 0.5,
  start: "70% 10%", // "50% 25%"
  end: "+=900 30%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to('#servicios',{
      onStart: () => {
        little_title_2.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to('#servicios',{
      onStart: () => {
        little_title_2.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to('#servicios',{
      onStart: () => {
        little_title_2.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to('#servicios',{
      onStart: () => {
        little_title_2.classList.add('op1_mt-0')
      }
    });
  },
});

// TXT Damos servicio a más de 

triggerTxt1Sec3 = ScrollTrigger.create({
  trigger: txt1_third,
  scrub: 0.5,
  start: "bottom 15%", // "50% 25%"
  end: "+=600 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    // console.log('onEnter triggerTxt1Sec3');
    gsap.to(txt1_third,{
      onStart: () => {
        // txt1_third.classList.remove('_marginTop-50')
        txt1_third.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to(txt1_third,{
      onStart: () => {
        txt1_third.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(txt1_third,{
      onStart: () => {
        txt1_third.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(txt1_third,{
      onStart: () => {
        txt1_third.classList.add('op1_mt-0')
      }
    });
  }
});

// TXT Número de Aerolíneas

triggerNumAerolineas = ScrollTrigger.create({
  trigger: numAerolineas,
  scrub: 0.5,
  start: "80% 20%", // "50% 25%"
  end: "+=500 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to('#numeroAerolineas',{
      onStart: ()=>{
        numeroAerolineas.classList.add('op1_mt-50')
        animateValueNumbers(numeroAerolineas, 20, 50, 700,false)
      }
    })
  },
  onLeave: () => {
    gsap.to('#numeroAerolineas',{
      onStart: ()=>{
        numeroAerolineas.classList.remove('op1_mt-50')
      }
    })
  },
  onLeaveBack: () => {
    gsap.to('#numeroAerolineas',{
      onStart: ()=>{
        numeroAerolineas.classList.remove('op1_mt-50')
      }
    })
  },
  onEnterBack: () => {
    gsap.to('#numeroAerolineas',{
      onStart: ()=>{
        numeroAerolineas.classList.add('op1_mt-50')
        animateValueNumbers(numeroAerolineas, 20, 50, 700,false)
      }
    })
  }
});

// TXT Aerolineas
triggerTxt2Sec3 = ScrollTrigger.create({
  trigger: txt2_third,
  scrub: 0.5,
  start: "bottom 15%", // "50% 25%"
  end: "+=400 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(txt2_third,{
      onStart: ()=>{
        txt2_third.classList.add('op1_mt-30')
      }
    });
  },
  onLeave: () => {
    gsap.to(txt2_third,{
      onStart: ()=>{
        txt2_third.classList.remove('op1_mt-30')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(txt2_third,{
      onStart: ()=>{
        txt2_third.classList.remove('op1_mt-30')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(txt2_third,{
      onStart: ()=>{
        txt2_third.classList.add('op1_mt-30')
      }
    });
  }
});

// Botón 2

triggerBtnSec3 = ScrollTrigger.create({
  trigger: button2,
  scrub: 0.5,
  start: "bottom 20%", // "50% 25%"
  end: "+=400 15%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(button2,{
      onStart: ()=>{
        button2.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to(button2,{
      onStart: ()=>{
        button2.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(button2,{
      onStart: ()=>{
        button2.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(button2,{
      onStart: ()=>{
        button2.classList.add('op1_mt-0')
      }
    });
  }
});
}
//----------------------------ANIMACION CARTELA IV ----------------------------------------------

function startCartela_04() {
//PIN Y LÍNEA
triggerSection04 = ScrollTrigger.create({
  trigger: contentForth,
  scrub: 0.5,
  start: "top 55%", // "50% 25%"
  end: "130% 30%", // "140% 51%"
  duration: 5.5,
  pin:'.content-fourth',
  onEnter: ()=>{
    gsap.to('#lineHome04',{
      onStart: () => {
        lineHome04.classList.add('siOpacity')
        lineHome04.classList.remove('noOpacity')
        lineHome04.classList.add('_widthLine-full')
        lineHome04.classList.remove('_widthLine-empty')
      },
    });
  },
  onLeave: () => {
    gsap.to('#lineHome04',{
      onStart: () => {
        lineHome04.classList.remove('siOpacity')
        lineHome04.classList.add('noOpacity')
        lineHome04.classList.remove('_widthLine-full')
        lineHome04.classList.add('_widthLine-empty')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to('#lineHome04',{
      onStart: () => {
        lineHome04.classList.remove('siOpacity')
        lineHome04.classList.add('noOpacity')
        lineHome04.classList.remove('_widthLine-full')
        lineHome04.classList.add('_widthLine-empty')
      }
    });
  },
  onEnterBack: () => {
    gsap.to('#lineHome04',{
      onStart: () => {
        lineHome04.classList.add('siOpacity')
        lineHome04.classList.remove('noOpacity')
        lineHome04.classList.add('_widthLine-full')
        lineHome04.classList.remove('_widthLine-empty')
      }
    });
  }
});

//TXT FLOTA
triggerFlota = ScrollTrigger.create({
  trigger: little_title_3,
  scrub: 0.5,
  start: "70% 20%", // "50% 25%"
  end: "+=900 30%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to('#flota',{
      onStart: () => {
        little_title_3.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to('#flota',{
      onStart: () => {
        little_title_3.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to('#flota',{
      onStart: () => {
        little_title_3.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to('#flota',{
      onStart: () => {
        little_title_3.classList.add('op1_mt-0')
      }
    });
  }
});

// TXT Una gran y versátil flota de

triggerTxt1Sec4 = ScrollTrigger.create({
  trigger: txt1_forth,
  scrub: 0.5,
  start: "bottom 15%", // "50% 25%"
  end: "+=600 10%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(txt1_forth,{
      onStart: () => {
        txt1_forth.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to(txt1_forth,{
      onStart: () => {
        txt1_forth.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(txt1_forth,{
      onStart: () => {
        txt1_forth.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(txt1_forth,{
      onStart: () => {
        txt1_forth.classList.add('op1_mt-0')
      }
    });
  }
});

// TXT Número flota

triggerNumFlota = ScrollTrigger.create({
  trigger: numFlota,
  scrub: 0.5,
  start: "70% 10%", // "50% 25%"
  end: "+=800 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(numFlota, {
      onStart: ()=>{
        numFlota.classList.add('op1_mt-30')
      }
    })
  },
  onLeave: () => {
    gsap.to(numFlota, {
      onStart: ()=>{
        numFlota.classList.remove('op1_mt-30')
      }
    })
  },
  onLeaveBack: () => {
    gsap.to(numFlota, {
      onStart: ()=>{
        numFlota.classList.remove('op1_mt-30')
      }
    })
  },
  onEnterBack: () => {
    gsap.to(numFlota, {
      onStart: ()=>{
        numFlota.classList.add('op1_mt-30')
      }
    })
  }
});

if(document.getElementById('sec_4_txt_1_2')){
  let txt1_forth_2 = document.getElementById('sec_4_txt_1_2')
  triggerTxt1Sec4_2 = ScrollTrigger.create({
    trigger: txt1_forth_2,
    scrub: 0.5,
    start: "top 5%", // "50% 25%"
    end: "+=600 20%", // "140% 51%"
    duration: 5.5,
    onEnter: ()=>{
      gsap.to(txt1_forth_2,{
        onStart: () => {
          //console.log('txt1_forth_2 onEnter ---------*******');
          txt1_forth_2.classList.add('op1_mt-40-mb-20')
        }
      });
    },
    onLeave: () => {
      gsap.to(txt1_forth_2,{
        onStart: () => {
          //console.log('txt1_forth_2 onLeave ---------*******');
          txt1_forth_2.classList.remove('op1_mt-40-mb-20')
        }
      });
    },
    onLeaveBack: () => {
      gsap.to(txt1_forth_2,{
        onStart: () => {
          //console.log('txt1_forth_2 onLeaveBack ---------*******');
          txt1_forth_2.classList.remove('op1_mt-40-mb-20')
        }
      });
    },
    onEnterBack: () => {
      gsap.to(txt1_forth_2,{
        onStart: () => {
          //console.log('txt1_forth_2 onEnterBack ---------*******');
          txt1_forth_2.classList.add('op1_mt-40-mb-20')
        }
      });
    }
  });
}


// Botón 3

triggerBtnSec4 = ScrollTrigger.create({
  trigger: button3,
  scrub: 0.5,
  start: "bottom 30%", // "50% 25%"
  end: "+=800 30%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(button3,{
      onStart: ()=>{
        button3.classList.add('op1_mt-15')
      }
    });
  },
  onLeave: () => {
    gsap.to(button3,{
      onStart: ()=>{
        button3.classList.remove('op1_mt-15')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(button3,{
      onStart: ()=>{
        button3.classList.remove('op1_mt-15')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(button3,{
      onStart: ()=>{
        button3.classList.add('op1_mt-15')
      }
    });
  }
});
}
//----------------------------ANIMACION CARTELA V ----------------------------------------------

function startCartela_05() {

//PIN Y LÍNEA

 triggerSection05 = ScrollTrigger.create({
  trigger: contentFive,
  scrub: 0.5,
  start: "top 20%", // "50% 25%"
  end: "270% 20%", // "140% 51%"
  duration: 5.5,
  pin:'.content5',
  onEnter: ()=>{
    gsap.to('#lineHome05',{
      onStart: () => {
        lineHome05.classList.add('siOpacity')
        lineHome05.classList.remove('noOpacity')
        lineHome05.classList.add('_widthLine-full')
        lineHome05.classList.remove('_widthLine-empty')
      }
    });
  },
  onLeave: () => {
    gsap.to('#lineHome05',{
      onStart: () => {
        lineHome05.classList.remove('siOpacity')
        lineHome05.classList.add('noOpacity')
        lineHome05.classList.remove('_widthLine-full')
        lineHome05.classList.add('_widthLine-empty')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to('#lineHome05',{
      onStart: () => {
        lineHome05.classList.remove('siOpacity')
        lineHome05.classList.add('noOpacity')
        lineHome05.classList.remove('_widthLine-full')
        lineHome05.classList.add('_widthLine-empty')
      }
    });
  },
  onEnterBack: () => {
    gsap.to('#lineHome05',{
      onStart: () => {
        lineHome05.classList.add('siOpacity')
        lineHome05.classList.remove('noOpacity')
        lineHome05.classList.add('_widthLine-full')
        lineHome05.classList.remove('_widthLine-empty')
      }
    });
  }
});

//TXT CONTACTA
 triggerContacta = ScrollTrigger.create({
  trigger: little_title_4,
  scrub: 0.5,
  start: "bottom 10%", // "50% 25%"
  end: "+=1300 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to('#contacta',{
      onStart: () => {
        little_title_4.classList.add('siOpacity')
        little_title_4.classList.remove('noOpacity')
      }
    });
  },
  onLeave: () => {
    gsap.to('#contacta',{
      onStart: () => {
        little_title_4.classList.remove('siOpacity')
        little_title_4.classList.add('noOpacity')
      }
    });
  },
  onLeaveBack: () => {
    //console.log('onLeaveBack contacta');
    gsap.to('#contacta',{
      onStart: () => {
        little_title_4.classList.remove('siOpacity')
        little_title_4.classList.add('noOpacity')
      }
    });
  },
  onEnterBack: () => {
    gsap.to('#contacta',{
      onStart: () => {
        little_title_4.classList.add('siOpacity')
        little_title_4.classList.remove('noOpacity')
      }
    });
  },
});

// TXT Estamos a tu disposición

 triggerTxt1Sec5 = ScrollTrigger.create({
  trigger: txt1_five,
  scrub: 0.5,
  start: "bottom 10%", // "50% 25%"
  end: "+=1300 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(txt1_five,{
      onStart: () => {
        txt1_five.classList.add('op1_mt-10')
      }
    });
  },
  onLeave: () => {
    gsap.to(txt1_five,{
      onStart: () => {
        txt1_five.classList.remove('op1_mt-10')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(txt1_five,{
      onStart: () => {
        txt1_five.classList.remove('op1_mt-10')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(txt1_five,{
      onStart: () => {
        txt1_five.classList.add('op1_mt-10')
      }
    });
  }
});

// TXT Número Horas

 triggerNumHoras = ScrollTrigger.create({
  trigger: numHoras,
  scrub: 0.5,
  start: "80% 10%", // "50% 25%"
  end: "+=1300 10%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(numHoras, {
      onStart: ()=>{
        numHoras.classList.add('op1_mt-40')
        animateValueNumbers(numHoras, 0, 24, 700,false)
      }
    })
  },
  onLeave: () => {
    gsap.to(numHoras, {
      onStart: ()=>{
        numHoras.classList.remove('op1_mt-40')
      }
    })
  },
  onLeaveBack: () => {
    gsap.to(numHoras, {
      onStart: ()=>{
        numHoras.classList.remove('op1_mt-40')
      }
    })
  },
  onEnterBack: () => {
    gsap.to(numHoras, {
      onStart: ()=>{
        numHoras.classList.add('op1_mt-40')
        animateValueNumbers(numHoras, 0, 24, 700,false)
      }
    })
  }
});

// TXT horas

 triggerTxtNumHoras = ScrollTrigger.create({
  trigger: txt2_five,
  scrub: 0.5,
  start: "bottom 15%", // "50% 25%"
  end: "+=1300 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(txt2_five,{
      onStart: ()=>{
        txt2_five.classList.add('op1_mt-40')
      }
    });
  },
  onLeave: () => {
    gsap.to(txt2_five,{
      onStart: ()=>{
        txt2_five.classList.remove('op1_mt-40')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(txt2_five,{
      onStart: ()=>{
        txt2_five.classList.remove('op1_mt-40')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(txt2_five,{
      onStart: ()=>{
        txt2_five.classList.add('op1_mt-40')
      }
    });
  }
});

// TXT Número Dias

 triggerNumDias = ScrollTrigger.create({
  trigger: numDias,
  scrub: 0.5,
  start: "80% 25%", // "50% 25%"
  end: "+=1300 10%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(numDias, {
      onStart: ()=>{
        numDias.classList.add('op1_mt-40')
        animateValueNumbers(numDias, 0, 7, 700,false)
      }
    })
  },
  onLeave: () => {
    gsap.to(numDias, {
      onStart: ()=>{
        numDias.classList.remove('op1_mt-40')
      }
    })
  },
  onLeaveBack: () => {
    gsap.to(numDias, {
      onStart: ()=>{
        numDias.classList.remove('op1_mt-40')
      }
    })
  },
  onEnterBack: () => {
    gsap.to(numDias, {
      onStart: ()=>{
        numDias.classList.add('op1_mt-40')
        animateValueNumbers(numDias, 0, 7, 700,false)
      }
    })
  }
});

// TXT dias

 triggerTxtNumDias = ScrollTrigger.create({
  trigger: txt3_five,
  scrub: 0.5,
  start: "bottom 20%", // "50% 25%"
  end: "+=1300 20%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(txt3_five,{
      onStart: ()=>{
        txt3_five.classList.add('op1_mt-40')
      }
    });
  },
  onLeave: () => {
    gsap.to(txt3_five,{
      onStart: ()=>{
        txt3_five.classList.remove('op1_mt-40')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(txt3_five,{
      onStart: ()=>{
        txt3_five.classList.remove('op1_mt-40')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(txt3_five,{
      onStart: ()=>{
        txt3_five.classList.add('op1_mt-40')
      }
    });
  }
});

// Botón 4

 triggerBtnSec5 = ScrollTrigger.create({
  trigger: button4,
  scrub: 0.5,
  start: "bottom 20%", // "50% 25%"
  end: "+=1000 10%", // "140% 51%"
  duration: 5.5,
  onEnter: ()=>{
    gsap.to(button4,{
      onStart: ()=>{
        button4.classList.add('op1_mt-0')
      }
    });
  },
  onLeave: () => {
    gsap.to(button4,{
      onStart: ()=>{
        button4.classList.remove('op1_mt-0')
      }
    });
  },
  onLeaveBack: () => {
    gsap.to(button4,{
      onStart: ()=>{
        button4.classList.remove('op1_mt-0')
      }
    });
  },
  onEnterBack: () => {
    gsap.to(button4,{
      onStart: ()=>{
        button4.classList.add('op1_mt-0')
      }
    });
  }
});

}


//ACTIVE CARTELAS
if (!initResolution.includes('MOBILE')) {
  startCartela_02()
  startCartela_03()
  startCartela_04()
  startCartela_05()
}

//---------------------------FUNCTION COUNTER NUMBER TO A ANOTHER NUMBER---------------------------------

function animateValueNumbers(horas, start, end, duration, ishoras=true) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    horas.innerHTML = Math.floor(progress * (end - start) + start);
    if(ishoras){horas.innerHTML += "h"}
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function animateValue(horas, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    horas.innerHTML = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}


//MOUSE PARALLAX

const mouse = {
}
document.addEventListener("mousemove", parallax);
function parallax(event) {
    const position = CANVAS_SCROLL.getAttribute("value");
    mouse.x = (event.clientX / SIZES.width) * 10 - 5
    mouse.y = - (event.clientY / SIZES.height) * 10 + 5

    CANVAS_SCROLL.style.transform = `translateX(${mouse.x}px) translateY(${mouse.y}px)`;

    CANVAS_STATIC.style.transform = `translateX(${mouse.x}px) translateY(${mouse.y}px)`;
}