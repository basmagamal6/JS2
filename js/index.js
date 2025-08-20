var quotes = [
        {quote : "Be yourself; everyone else is already taken." , author : "__Oscar Wilde"},
        {quote : "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe." , author : "__Albert Einstein"},
        {quote : "A room without books is like a body without a soul." , author : "__Marcus Tullius Cicero"},
        {quote : "You only live once, but if you do it right, once is enough." , author : "__Mae West"},
        {quote : "Be the change that you wish to see in the world." , author : "__Mahatma Gandhi"},
        {quote : "In three words I can sum up everything I've learned about life: it goes on." , author : "__Robert Frost"},
        {quote : "If you tell the truth, you don't have to remember anything." , author : "__Mark Twain"},
        {quote : 'Friendship ... is born at the moment when one man says to another "What! You too? I thought that no one but myself ."' , author : "__C.S. Lewis, The Four Loves"},
        {quote : "To live is the rarest thing in the world. Most people exist, that is all." , author : "__Oscar Wilde"},
        {quote : "A friend is someone who knows all about you and still loves you." , author : "__Elbert Hubbard"},
    ];
var quoteParagraph = document.getElementById("quote");
var authorParagraph = document.getElementById("author");     
var currentNum = -1;

function getQuote(){
    var randomNum;
    do{
        randomNum = parseInt(Math.random() * quotes.length);
        quoteParagraph.innerHTML = quotes[randomNum].quote;
        authorParagraph.innerHTML = quotes[randomNum].author;
    }while(randomNum == currentNum)
        currentNum = randomNum;
}
