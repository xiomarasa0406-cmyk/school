function changeLogo() {
    document.getElementById("logoImage").style.display="none";
    document.getElementById("logoText").style.display="block";
}



let pictures=[
    "restaurant_staff_photo_4.jpg",
    "restaurant_interior.jpg",
    "restaurant_interior_2.jpg",
    "restaurant_interior_3.jpg",
    "restaurant_photo.jpg",
    "restaurant_staff_photo.jpg",
    "restaurant_staff_photo_2.jpg",
    "restaurant_staff_photo_3.jpg",
    
]

let pictureNumber = 0;
function nextImage() {
    pictureNumber++;
    if (pictureNumber >= pictures.length) {
        pictureNumber = 0;
    }   

    document.getElementById ("slide").src = pictures[pictureNumber];
}

function previousImage() {
    pictureNumber--;
    if (pictureNumber < 0) {
        pictureNumber = pictures.length - 1;
    }
    document.getElementById ("slide").src = pictures[pictureNumber];
}