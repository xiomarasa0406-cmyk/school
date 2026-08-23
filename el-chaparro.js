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


// READ MORE BUTTON

function toggleStory() {

    let story = document.getElementById("moreStory");

    let button = document.getElementById("storyButton");


    if (story.style.display === "block") {

        story.style.display = "none";

        button.textContent = "Read More";

    }

    else {

        story.style.display = "block";

        button.textContent = "Show Less";

    }
}



// RESTAURANT FACTS

let facts = [

    "El Chaparro has been open since 2008.",

    "El Chaparro is a family-owned restaurant.",

    "We always aim for health inspection scores of 90 or higher.",

    "This year we received a health inspection score of 100!",

    "We love celebrating birthdays with our guests.",

    "We want every customer to feel like part of our family."

];


let factNumber = 0;


function showFact() {

    document.getElementById("factText").textContent = facts[factNumber];

    factNumber++;


    if (factNumber >= facts.length) {

        factNumber = 0;

    }

}

let picturesabout=[
    "restaurant_staff_photo_4.jpg",
    "restaurant_interior.jpg",
    "restaurant_interior_2.jpg",
    "restaurant_interior_3.jpg",
    "restaurant_photo.jpg",
    "restaurant_staff_photo.jpg",
    "restaurant_staff_photo_2.jpg",
    "restaurant_staff_photo_3.jpg",
    
]

let pictureaboutNumber = 0;
function nextImageabout() {
    pictureaboutNumber++;
    if (pictureaboutNumber >= picturesabout.length) {
        pictureabouNumber = 0;
    }   

    document.getElementById ("slideabout").src = picturesabout[pictureaboutNumber];
}

function previousImageabout() {
    pictureaboutNumber--;
    if (pictureaboutNumber < 0) {
        pictureaboutNumber = picturesabout.length - 1;
    }
    document.getElementById ("slideabout").src = picturesabout[pictureaboutNumber];
}