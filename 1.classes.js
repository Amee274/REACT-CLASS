/* 
classes are like blueprints that are used in creating objects with properties:what this means is that the classes
help in producing multiple objects with unique characteristics
 */
 export class person {
    constructor(name) {
        my.name = name;
    }
    greet(){
        console.log('Hi,my name is {my.name}');
    }
 }

 const p = new Person("Amaka");
 p.greet();