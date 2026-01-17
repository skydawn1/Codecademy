interface Card {
    suit: 'Hearts' | 'Diamonds' | 'Clubs' | 'Spades';
    value: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 'J' | 'Q' | 'K' | 'A';
}

interface cardDeck {
    cards: Card[];
    draw(): Card | undefined;
}

interface gamePlayer {
    name: string;
    hand: Card[];
    addToHand(deck: cardDeck): void;
}

class Deck implements cardDeck {
    cards: Card[] = [];

    suits: Card['suit'][] = [
        'Hearts',
        'Diamonds',
        'Clubs',
        'Spades'
    ];

    values: Card['value'][] = [
        2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K', 'A'
    ];

    constructor() {
        this.initCards();
        this.shuffleCards();
    }

    initCards(): void {
        for (const suit of this.suits) {
            for (const value of this.values) {
                this.cards.push({ suit, value });
            }
        }
    }

    shuffleCards(): void {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const k = Math.floor(Math.random() * (i + 1));
            const j = this.cards[i]!;
            this.cards[i] = this.cards[k]!;
            this.cards[k] = j;
        }
    }

    draw(): Card | undefined {
        return this.cards.pop();
    }
}

class Player implements gamePlayer {
    name: string;
    hand: Card[] = [];

    constructor(name: string) {
        this.name = name;
    }

    addToHand(deck: cardDeck): void {
        const card = deck.draw();
        if (!card) return;

        this.hand.push(card);
        console.log(this.hand);
    }
}

const myDeck = new Deck();

const player1 = new Player('J Bond');
player1.addToHand(myDeck);
player1.addToHand(myDeck);
player1.addToHand(myDeck);
player1.addToHand(myDeck);
player1.addToHand(myDeck);

const player2 = new Player('Le Chiffre');
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);
player2.addToHand(myDeck);

const player3 = new Player('Vesper Lynd');
player3.addToHand(myDeck);
player3.addToHand(myDeck);
player3.addToHand(myDeck);
player3.addToHand(myDeck);
player3.addToHand(myDeck);