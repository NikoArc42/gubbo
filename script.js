/*const data = {-
    houseStark: {
        Eddard: {
            nickname: "Ned"
            title: "Hand og the King"
        },
        Caitlyn: {
            nickname: "Cat"
        },
    },
    houseLannister: {
        Tywin: {
            nickname: null,
        },
    },
};

//----------------
const houses = JSON.parse(await (await fetch("houses.json")).text());

console.log(houses)*/


async function gotHouses() {
    const data = fetch("houses.json");
    console.log(data);

    const response = await data.json();
    console.log(response);
    console.log(response)["House Stark"]
    console.log(response)
}
gotHouses();
