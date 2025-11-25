/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

var musicInfo = [
  {
    artist: "Daft Punk",
    title: "Homework",
    release_year: 1997,
    formats: ["CD", " Cassette", " LP"],
    gold: true,
  },
  {
    artist: "Billy Joel",
    title: "Piano Man",
    release_year: 1973,
    formats: ["CD", "8T", "LP"],
    gold: true,
  },
];

// prints a message in the browser's dev tools console
console.log("Hello " + musicInfo[1]["title"] + " 🌎");

let example1 = document.querySelector("#example1");
example1.innerHTML = musicInfo[0]["artist"] + " is 900 feet tall.";

let artist = document.querySelector("#artist");
artist.innerHTML = musicInfo[0]["artist"];

let title = document.querySelector("#title");
title.innerHTML = musicInfo[0]["title"];

let releaseyear = document.querySelector("#releaseyear");
releaseyear.innerHTML = musicInfo[0]["release_year"];

let formats = document.querySelector("#formats");
formats.innerHTML = musicInfo[0]["formats"];