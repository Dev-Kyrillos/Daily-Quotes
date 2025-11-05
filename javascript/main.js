var arrOfQuotes = [{
    "quote": "''The only limit to our realization of tomorrow is our doubts of today.''",
    "author": "~Franklin D. Roosevelt"
},
{
    "quote": "''A friend is someone who knows all about you and still loves you.''",
    "author": "~Elbert Hubbard"
},
{
    "quote": "''Always forgive your enemies; nothing annoys them so much.''",
    "author": "~oscar Wilde"
},
{ 
    "quote": "''To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.''",
    "author": "~Ralph Waldo Emerson"
},
{
    "quote": "''anyone who had never made a mistake had never tried anything new.''",
    "author": "~albert Einstein"
},
{
    "quote": "''those who dare to fail miserably can achieve greatly.''",
    "author": "~jhon F. Kennedy"
},
{
    "quote": "''life is 10% what happens to us and 90% how we react to it.''",
    "author": "~charles R. Swindoll"
}];

     var lastrandom = null;
    var randomIndex;

    let showQouteBtn = document.getElementById("show-quote");
showQouteBtn.onclick = generateQuote;

function generateQuote() {
   showQouteBtn.style.backgroundColor = "#ECEFCA";
    showQouteBtn.style.color = "red";
    showQouteBtn.innerHTML = "Another Quote!";


    do {
        randomIndex = Math.floor(Math.random() * arrOfQuotes.length);
    } while (lastrandom == randomIndex);

    lastrandom = randomIndex;

    console.log(randomIndex);
    document.getElementById("show").innerHTML = arrOfQuotes[randomIndex].quote;
    document.getElementById("author").innerHTML = arrOfQuotes[randomIndex].author;
}