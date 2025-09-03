//1
class Rectangle {
    constructor(width, height) {
        this._width = width;
        this._height = height;
    }

    get width() {
        return this._width;
    }
    set width(value) {
        if (value > 0) {
            this._width = value;
        } else {
            console.log("Width must be positive.");
        }
    }

    get height() {
        return this._height;
    }
    set height(value) {
        if (value > 0) {
            this._height = value;
        } else {
            console.log("Height must be positive.");
        }
    }

    getArea() {
        return this._width * this._height;
    }

    getPerimeter() {
        return 2 * (this._width + this._height);
    }

    static isSquare(rect) {
        return rect.width === rect.height;
    }
}

const rect1 = new Rectangle(10, 20);
console.log("Area:", rect1.getArea());
console.log("Perimeter:", rect1.getPerimeter());
console.log("R1 Is square?", Rectangle.isSquare(rect1));

const rect2 = new Rectangle(15, 15);
console.log("R2 Is square?", Rectangle.isSquare(rect2));


//2
class BankAccount {
    constructor(accountNumber, balance) {
        this._accountNumber = accountNumber;
        this._balance = balance >= 0 ? balance : 0;
    }

    get accountNumber() {
        return this._accountNumber;
    }
    set accountNumber(value) {
        this._accountNumber = value;
    }

    get balance() {
        return this._balance;
    }
    set balance(value) {
        if (value < 0) {
            console.log("Balance cannot be negative!");
        } else {
            this._balance = value;
        }
    }

    deposit(amount) {
        if (amount > 0) {
            this._balance += amount;
            console.log(`Deposited ${amount}. New balance: ${this._balance}`);
        } else {
            console.log("Deposit must be positive.");
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this._balance) {
            this._balance -= amount;
            console.log(`Withdrew ${amount}. New balance: ${this._balance}`);
        } else {
            console.log("Withdrawal failed: insufficient funds or invalid amount.");
        }
    }

    static transferFunds(fromAccount, toAccount, amount) {
        if (
            amount > 0 &&
            fromAccount instanceof BankAccount &&
            toAccount instanceof BankAccount &&
            fromAccount._balance >= amount
        ) {
            fromAccount._balance -= amount;
            toAccount._balance += amount;
            console.log(
                `Transferred ${amount} from Account ${fromAccount._accountNumber} to Account ${toAccount._accountNumber}`
            );
        } else {
            console.log("Transfer failed: insufficient funds, invalid amount, or invalid accounts.");
        }
    }
}

const acc1 = new BankAccount(101, 500);
const acc2 = new BankAccount(102, 200);

acc1.deposit(100);
acc1.withdraw(50);
BankAccount.transferFunds(acc1, acc2, 300);

console.log("Acc1 balance:", acc1.balance);
console.log("Acc2 balance:", acc2.balance);
