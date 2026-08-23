function changeLogo() {
    document.getElementById("logoImage").style.display="none";
    document.getElementById("logoText").style.display="block";
}


// BACK TO TOP

function backToTop() {

    window.scrollTo(0, 0);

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

    "El Chaparro is a family owned restaurant.",

    "We always aim for health inspection scores of 90 or higher.",

    "This year(2026) we received a health inspection score of 100!",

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

let picturesabout = [
    "restaurant_staff_group.jpg",
    "restaurant_staff_manager.jpg",
    "restaurant_staff_photo_4.jpg",
    "restaurant_guests_sombreros.jpg",
    "restaurant_guests.jpg",
    "restaurant_kitchen_staff.jpg",
    "restaurant_photo.jpg",
    "restaurant_staff_drink.jpg"
];

let pictureaboutNumber = 0;


function nextImageabout() {

    pictureaboutNumber++;

    if (pictureaboutNumber >= picturesabout.length) {
        pictureaboutNumber = 0;
    }

    document.getElementById("slideabout").src =
        picturesabout[pictureaboutNumber];
}


function previousImageabout() {

    pictureaboutNumber--;

    if (pictureaboutNumber < 0) {
        pictureaboutNumber = picturesabout.length - 1;
    }

    document.getElementById("slideabout").src =
        picturesabout[pictureaboutNumber];
}

function showContact() {
    document.getElementById("contactDetails").style.display = "block";
}

function openMap() {
    window.open("https://maps.app.goo.gl/MBrzE2QT1NogSNay6")
}


function openSocial(site) {

    let message = document.getElementById("socialMessage");


    if (site === "instagram") {

        message.textContent = "Opening our Instagram!";

        window.open("https://www.instagram.com/el_chaparro_cov?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==");

    }


    else if (site === "facebook") {

        message.textContent = "Opening our Facebook!";

        window.open("https://www.facebook.com/ElChaparroCovington/mentions/");

    }


    else if (site === "tiktok") {

        message.textContent = "Opening our TikTok!";

        window.open("https://www.tiktok.com/@elchaparrocov?is_from_webapp=1&sender_device=pc");

    }

}
// SHOW AND HIDE RESTAURANT HOURS

function showHours() {

    let hours =
        document.getElementById("restaurantHours");

    let button =
        document.getElementById("hoursButton");


    if (hours.style.display === "block") {

        hours.style.display = "none";

        button.textContent = "Show Restaurant Hours";

    }

    else {

        hours.style.display = "block";

        button.textContent = "Hide Restaurant Hours";

    }

}
