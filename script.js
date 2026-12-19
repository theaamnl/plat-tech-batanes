var places = [
    {
        name: "Basco Lighthouse",
        town: "Naidi Hills, Basco",
        image: "images/basco-lighthouse.jpg",
        desc: "A stone lighthouse on top of Naidi Hills. From here you can see Basco town, the port and Mt. Iraya. It is a popular place to watch the sunset."
    },
    {
        name: "Vayang Rolling Hills",
        town: "Basco",
        image: "images/vayang-rolling-hills.jpg",
        desc: "Green rolling hills beside the sea where cows and carabaos graze. It is one of the most photographed views in Batanes."
    },
    {
        name: "Marlboro Country",
        town: "Racuh a Payaman, Mahatao",
        image: "images/marlboro-country.jpg",
        desc: "A wide pasture land used by the locals for their animals. It overlooks the Pacific Ocean and has a view of Mt. Iraya."
    },
    {
        name: "House of Dakay",
        town: "San Vicente, Ivana",
        image: "images/house-of-dakay.jpg",
        desc: "Built in 1887, it is known as the oldest surviving Ivatan stone house. Its thick walls and cogon roof protect it from strong typhoons."
    },
    {
        name: "Honesty Coffee Shop",
        town: "Ivana",
        image: "images/honesty-coffee-shop.jpg",
        desc: "A small store without a storekeeper. Customers write what they bought in a logbook and leave their payment in a box."
    },
    {
        name: "Chavayan Village",
        town: "Sabtang Island",
        image: "images/chavayan-village.jpg",
        desc: "An old village with traditional stone houses and cogon roofs. You can get here by riding a faluwa boat from Ivana port."
    }
];

function showPlace(number) {
    var place = places[number];

    document.getElementById("gallery").style.display = "none";
    document.getElementById("bigPhoto").style.display = "block";
    document.getElementById("bigPhoto").src = place.image;
    document.getElementById("bigPhoto").alt = place.name;

    document.getElementById("placeName").innerHTML = place.name;
    document.getElementById("placeTown").innerHTML = place.town + ", Batanes";
    document.getElementById("placeDesc").innerHTML = place.desc;
    document.getElementById("caption").innerHTML = place.name;

    highlight(number);
}

function showBatanes() {
    document.getElementById("gallery").style.display = "flex";
    document.getElementById("bigPhoto").style.display = "none";

    document.getElementById("placeName").innerHTML = "Welcome to Batanes!";
    document.getElementById("placeTown").innerHTML = "Northernmost province of the Philippines";
    document.getElementById("placeDesc").innerHTML = "Choose a tourist spot from the pictures above.";
    document.getElementById("caption").innerHTML = "Batanes, Philippines";

    highlight(-1);
}

function highlight(number) {
    var stories = document.getElementsByClassName("story");

    for (var i = 0; i < stories.length; i++) {
        stories[i].classList.remove("active");
    }
    if (number >= 0) {
        stories[number].classList.add("active");
    }

    var info = document.getElementById("info");
    info.classList.remove("fade");
    void info.offsetWidth;
    info.classList.add("fade");
}

window.onload = showBatanes;
