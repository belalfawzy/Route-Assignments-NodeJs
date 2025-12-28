    // A
        //1.
        //let a = '123';
        //console.log(Number(a)+7);

        //2.
        //let a = undefined;
        //if(a) console.log(`Valid`);
        //else console.log(`Invalid`);

        //3.
        //for(let i=0; i<10; i++)
        //    if(i%2) console.log(i);
        //    else continue;

        //4.
        //const a = [1,2,3,4,5];
        //a.filter(x => x%2 ? null : console.log(x));
        
        //5.
        //let a = [1,2,3], b = [4,5,6];
        //let c = a.concat(b);
        //console.log(c);

        //OR
        //let a = [1,2,3], b = [4,5,6];
        //console.log([...a,...b]);

        //6.
        //let input = 7;
        //switch(input){
        //    case 1:
        //        console.log('Sun');
        //        break;
        //    case 2:
        //        console.log('Mon');
        //        break;
        //    case 3:
        //        console.log('Tue');
        //        break;
        //    case 4:
        //        console.log('Wed');
        //        break;
        //    case 5:
        //        console.log('Thu');
        //        break;
        //    case 6:
        //        console.log('Fri');
        //        break;
        //    case 7:
        //        console.log('Sat');
        //        break;
        //    default:
        //        console.log('Invalid input');
        //}

        //7.
        //let a = ["apple", "banana", "cherry"];
        //a.map((item) => console.log(item.length));

        //8.
        //const IsDivisible = (a) =>  !(a % 5) && !(a % 3);
        //console.log(Boolean(IsDivisible(15)));

        //9.
        //const square = (a) => a * a;
        //console.log(square(5));

        //10.
        //let object = {name: `Belal`, age: 21};
        //
        //const formatObject = (obj) => {
        //    return `${obj.name} is ${obj.age} years old.`;
        //}
        //console.log(formatObject(object));

        //11.
        //const fun = (...param) => {
        //    let a = 0;
        //    for (const i of param) {
        //        a += i;
        //    }
        //    return a;
        //}
        //console.log(fun(5,6,7,8,9,10));


        //12.
        //const fun = () => {
        //    return new Promise((resolve) => {
        //        setTimeout(() => {
        //            resolve("Success");
        //        }, 2000);
        //    });
        //}
        //fun().then((message) => {
        //    console.log(message);
        //});

        //13.
        //const mx = (a) => {
        //    let max = a[0];
        //    for(let i=1; i<a.length; i++){
        //        if(a[i]>max) max = a[i];
        //    }
        //    return max;
        //}
        //console.log(mx([1, 3, 7, 2, 4]));

        //14.
        //const fun = (obj) => {
        //    return Object.keys(obj);
        //}
        //console.log(fun({name: 'belal', age: 21, city: 'Cairo'}));

        //15.
        //const fun = (a) => {
        //    return a.split(' ');
        //}
        //console.log(fun("hello belal fawzy in js"));


        //-----------------------------------------------------------------------------------------------------------------------

    // B
        /*
        1. forEach : using for arrays to loop in each element in the array and call a function with that element 
        + cannot return a value 
         + cannot use break/continue keywords
         
         for ...of : used to loop through iterable objects (like arrays, strings, maps, sets, etc.)
         + can use break/continue keywords 
         + can return values using functions 
        */


        /*
        2. hoisting : it means that js moves the declaration of var and fun at the topest scope before executing the code
        ex:
        console.log(a); // undefined
        var a = 5; 
        why undefined not error? because js move the declaration of a to the top like this

        TDZ (temporal dead zone) : it is the part of the code where let and const vars are not accessible before their declaration
        ex:
        console.log(b); //error
        let b = 10;
        why error? because let and const are not hoisted like var

        */

        /*
        3. === : compare both value and type
        == : compare only value 

        */
       

        /*
        4. because if the promise is filed the code will throw an error and stop executing.
        */


        /*
        5. Type coercion : it is the automatic or implicit conversion of values from one data type to another
        ex:
        let a = '5'; // string

        type conversion: it is the explicit conversion of values from one data type to another

        */