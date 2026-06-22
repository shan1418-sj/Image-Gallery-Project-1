const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;

images.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        currentIndex=index;
        showImage();
        lightbox.style.display="flex";

    });

});

function showImage(){
    lightboxImg.src=images[currentIndex].src;
}

nextBtn.addEventListener("click",()=>{

    currentIndex++;

    if(currentIndex>=images.length){
        currentIndex=0;
    }

    showImage();

});

prevBtn.addEventListener("click",()=>{

    currentIndex--;

    if(currentIndex<0){
        currentIndex=images.length-1;
    }

    showImage();

});

closeBtn.addEventListener("click",()=>{
    lightbox.style.display="none";
});

function filterImages(category){

    const allImages=document.querySelectorAll(".image");

    allImages.forEach(img=>{

        if(category==="all"){
            img.style.display="block";
        }

        else if(img.classList.contains(category)){
            img.style.display="block";
        }

        else{
            img.style.display="none";
        }

    });

}