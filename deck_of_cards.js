class Deck{
	cards = [];
	suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
	numbers = [2,3,4,5,6,7,8,9,10,'J','Q','K','A'];
	constructor(){
		this.initCards();
		this.shuffleCards();

	}

	initCards(){
		var card = "";
		for(let suit of this.suits){
			for (var number of this.numbers){
				card = `${number} of ${suit}`;
				this.cards.push(card);

			}
		}
	}
	shuffleCards(){
        for (let i = this.cards.length -1; i > 0; i--) {
            var k = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[k]] = [this.cards[k], this.cards[i]];
        }
    }
	draw(){
		var cardDrawn = "";
		cardDrawn = this.cards.pop();
		return cardDrawn;
	}

}

class Player{
	name = "";
	hand = [];
	constructor(name){
		this.name = name;
	}

	addToHand(deck){
		// the "!" checks if value is falsey/zero/null - "||" means "or".
		// This checks if there is there is a deck or a pop function. If not, the function ends.
		if(!deck || !deck.cards || !deck.cards.length) return;
		var card = deck.draw();
		this.hand.push(card);
		console.log(this.hand);
	}
}

var myDeck = new Deck();

var player1 = new Player('J_Bond')
console.log(player1);
player1.addToHand(myDeck);
player1.addToHand(myDeck);
player1.addToHand(myDeck);
player1.addToHand(myDeck);
player1.addToHand(myDeck);


var player2 = new Player('Le_Chiffre')
console.log(player1);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);

var player3 = new Player('Vesper_Lynd')
console.log(player1);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);