
        let buttonLightMode = document.querySelector('div#switch');

        buttonLightMode.addEventListener("click", ()=>{
           
            let tagHTML = document.querySelector('html');

            tagHTML.className ? tagHTML.removeAttribute("class") : tagHTML.setAttribute("class","light")    
          
            
        })
