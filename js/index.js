var quotes = [
    { name: "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”", author: "― Albert Einstein" },
    { name: "“Be the change that you wish to see in the world.”", author: "― Mahatma Gandhi" },
    { name: "“If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.”", author: "― J.K. Rowling, Harry Potter and the Goblet of Fire" },
    { name: "“Here's to the crazy ones. The misfits. The rebels. The troublemakers. The round pegs in the square holes. The ones who see things differently. They're not fond of rules. And they have no respect for the status quo. You can quote them, disagree with them, glorify or vilify them. About the only thing you can't do is ignore them. Because they change things. They push the human race forward. And while some may see them as the crazy ones, we see genius. Because the people who are crazy enough to think they can change the world, are the ones who do.”", author: "― Steve Jobs" },
    { name: "“I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.”", author: "― Maya Angelou" },
    { name: "“Be the change you wish to see in the world.”", author: "―Mahatma Gandhi" },
    { name: "“Life is either a daring adventure or nothing at all.”", author: "―Helen Keller" },
    { name: "“Don’t wait for opportunity, create it.”", author: "―George Bernard Shaw" },
    { name: "“The mind is like a parachute; it only works when open.”", author: "―Albert Einstein" },
    { name: "“Happiness is not something ready-made; it comes from your own actions.”", author: "―Dalai Lama" },
    { name: "“Success is the ability to go from failure to failure without losing enthusiasm.”", author: "―Winston Churchill" },
    { name: "“If you want to live a happy life, tie it to a goal, not to people or things.”", author: "—Albert Einstein" },
    { name: "“Knowledge is power.”", author: "—Francis Bacon" },
    { name: "“Time is the most precious thing we have, so don’t waste it.”", author: "—Benjamin Franklin" },
    { name: "“The human mind is like a parachute; it only works when it is open.”", author: "—Thomas Dewar" },
    { name: "“Success is not final, failure is not fatal: it is the courage to continue that counts.”", author: "—Winston Churchill" },
    { name: "“It’s not about falling, but about rising after the fall.”", author: "—Nelson Mandela " },
    { name: "“Life is short, so don’t weaken.”", author: "—Mark Twain " },
    { name: "“Creativity is intelligence having fun.”", author: "—Albert Einstein" },
    { name: "“If you can dream it, you can do it.”", author: "—Walt Disney" },
    { name: "“Hard work beats talent when talent doesn’t work hard.”", author: "―Kevin Durant " },
    { name: "“Greatness does not come from strength, but from will.”", author: "—Mahatma Gandhi" },
]
function generateQuote() {
    var randomquotes = Math.floor(Math.random() * quotes.length);
    document.getElementById("nameOfQuote").innerHTML = quotes[randomquotes].name;
    document.getElementById("authorOfQuote").innerHTML = quotes[randomquotes].author;
}





