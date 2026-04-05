
  //slider item page
//   left/right arrow click par horizontal scroll.

  function sideScroll(elementId, distance) {
    var container = document.getElementById(elementId);
    container.scrollLeft += distance;
}

document.addEventListener('DOMContentLoaded', () => {
    const mainImg = document.getElementById('mainImg');
    const colorText = document.getElementById('colorNameText');
    const thumbnails = document.querySelectorAll('.thumbnails img');
    const swatches = document.querySelectorAll('.swatch img');

    //  Side Thumbnails par Mouseover (Hover) Effect
    thumbnails.forEach(thumb => {
        thumb.addEventListener('mouseover', () => {
            
            mainImg.src = thumb.src;
            
           
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });

    //  Color Swatches par Mouseover (Hover) Effect
    swatches.forEach(swatch => {
        swatch.addEventListener('mouseover', () => {
      
            mainImg.src = swatch.src;
            
            
            colorText.innerText = swatch.alt;
            
            // Border (active class) ko update karein
            document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
            swatch.parentElement.classList.add('active');
        });
    });
});



// -------------------------------------------------------girls section
window.onload = function() {
    //  URL se data lay ga
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    const imgPath = params.get('img');
    const price = params.get('price');

    //  Title update 
    if (name) {
        document.getElementById('productTitle').innerText = name;
        document.title = name;
    }

    //  Price update  (Dono jagah: center aur side box mein)
    if (price) {
        document.getElementById('productPrice').innerText = price;
        document.getElementById('sidePrice').innerText = price;
    }

    //  Image update 
    if (imgPath) {
        document.getElementById('mainImg').src = imgPath;
        document.getElementById('thumb1').src = imgPath; 
    }
};


const thumbnails = document.querySelectorAll('.thumbnails img');
const mainImg = document.getElementById('mainImg');

thumbnails.forEach(thumb => {
    thumb.onclick = function() {
       
        mainImg.src = this.src;

        thumbnails.forEach(t => {
            t.style.border = "none";
            t.style.opacity = "0.6"; 
        });

        
        this.style.border = "2px solid #e77600"; 
        this.style.opacity = "1"; 
    };
});



// -------------------------------girls section mouse over---------------------
function changeImage(imgSrc, colorName, element) {
    //  Main image ko update 
    const mainImg = document.getElementById('mainImg');
    if (mainImg) {
        mainImg.src = imgSrc;
    }
    
    //  Color name text ko update 
    const colorLabel = document.getElementById('selectedColorName');
    if (colorLabel) {
        colorLabel.innerText = colorName;
    }

    //  Orange border (active class)  handle 
    const swatches = document.querySelectorAll('.swatch');
    swatches.forEach(s => s.classList.remove('active'));
    element.classList.add('active');
}


//---------------------------------------- video ---------------------
function playLocalVideo(videoPath, element) {
        //  Main player  select 
        var video = document.getElementById('mainVideoPlayer');
        
        //  Video  source change 
        video.src = videoPath;
        video.play();

       
        var allCards = document.getElementsByClassName('video-card');
        for (var i = 0; i < allCards.length; i++) {
            
            allCards[i].className = 'video-card';
        }

        //  Jis card par click kiya, uski class mein 'active' add 
        element.className = 'video-card active';
    }

  