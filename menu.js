function searchMenu() {

    let search =
        document.getElementById("menuSearch").value.toLowerCase();

    let items =
        document.getElementsByClassName("menu-item");

    let message =
        document.getElementById("searchMessage");


    for (let i = 0; i < items.length; i++) {

        let food =
            items[i].textContent.toLowerCase();


        if (food.includes(search)) {

            items[i].style.display = "block";

        }

        else {

            items[i].style.display = "none";

        }

    }


    if (search == "") {

        message.textContent = "";

    }

    else {

        message.textContent =
            "Showing results for: " + search;

    }

}



// CLEAR SEARCH

function clearSearch() {

    document.getElementById("menuSearch").value = "";

    document.getElementById("searchMessage").textContent = "";

    let items =
        document.getElementsByClassName("menu-item");


    for (let i = 0; i < items.length; i++) {

        items[i].style.display = "block";

    }

}



// CATEGORY BUTTONS

function showCategory(category) {

    let items =
        document.getElementsByClassName("menu-item");


    for (let i = 0; i < items.length; i++) {


        if (category === "all") {

            items[i].style.display = "block";

        }


        else if (items[i].classList.contains(category)) {

            items[i].style.display = "block";

        }


        else {

            items[i].style.display = "none";

        }

    }

}



// RANDOM FOOD

let foodChoices = [

    {
        name: "Cheese Dip",
        category: "Appetizer"
    },

    {
        name: "Wings",
        category: "Appetizer"
    },

    {
        name: "Chicken Salad",
        category: "Soup and Salad"
    },

    {
        name: "Chicken Tacos",
        category: "Taco"
    },

    {
        name: "Asada Tacos",
        category: "Taco"
    },

    {
        name: "Chicken Quesadilla",
        category: "Quesadilla"
    },

    {
        name: "Sizzling Fajitas",
        category: "Fajita"
    },

    {
        name: "Arroz con Pollo",
        category: "Specialty"
    },

    {
        name: "House Special",
        category: "Specialty"
    }

];


function randomFood() {

    let randomNumber =
        Math.floor(Math.random() * foodChoices.length);

    let selectedFood = foodChoices[randomNumber];

    document.getElementById("randomMessage").textContent =
        "You should try: " + selectedFood.name +
        " | Category: " + selectedFood.category;

}
// MAKES FOOD PICTURES BIGGER WHEN CLICKED

function makeBigger(image) {

    if (image.style.transform === "scale(1.9)") {

        image.style.transform = "scale(1)";
        image.style.zIndex = "1";

    }

    else {

        image.style.transform = "scale(1.9)";
        image.style.zIndex = "10";

    }

}