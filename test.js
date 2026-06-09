class Animal {
  constructor(name, age, legs, species, status) {
    this.name = name;
    this.age = age;
    this.legs = legs;
    this.species = species;
    this.status = status;
  }
  introduce() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}
class Shark extends Animal{
    constructor(name, age, status){
        super(name, age, status);
        this.legs = 0;
        this.species = 'shark';
    }

}
class Cat extends Animal{
    constructor(name, age, status){
        super(name, age, status);
           this.legs = 4;
           this.species = 'cat'
    }
    introduce(){
        return `Hello, my name is ${this.name} and I am ${this.age} years old.  Meow meow!`;
    }
}
class Dog extends Animal{
    constructor(name, age, status, master){
        super(name, age, status, master);
        this.legs = 4;
        this.species = 'Dog';
    }
    introduce(){
     return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
    greetMaster(){
        return `Hello ${this.master}`
    }
}

//shark 
const shak = new Shark('Carcut', 40, 'unhappy')
console.log(shak.introduce())
//Cat
const cat = new Cat('Example', 10, 'Happy');
console.log(cat.introduce());
//Dog
const dog = new Dog('puppy', 4, 'calm')
console.log(dog.introduce())