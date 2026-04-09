let str="HELLO";
let arr=str.split("");
// console.log(arr);
let newArr=new Map();// Map is a data structure that stores key-value pairs. It allows us to store and retrieve values based on unique keys. In this case, we will use the characters of the string as keys and their frequencies as values.
for(let i=0;i<arr.length;i++){// Loop through the array of characters and update the frequency count in the Map. If the character is not already in the Map, we add it with a count of 1. If it is already present, we increment its count by 1.
    if(!newArr.has(arr[i])){// The has() method checks if the Map already contains the specified key (character in this case). If it does not exist, we add it to the Map with a count of 1 using the set() method. If it already exists, we retrieve its current count using the get() method, increment it by 1, and update the Map with the new count.   
        newArr.set(arr[i],1);// The set() method is used to add a new key-value pair to the Map. In this case, we are adding the character (arr[i]) as the key and the initial count of 1 as the value.
    } else {
        newArr.set(arr[i],newArr.get(arr[i])+1);// The get() method is used to retrieve the current count of the character from the Map. We then increment this count by 1 and update the Map with the new count using the set() method again.
    }
}
let currentMax=0;
let maxChar="";
for(let [key,value] of newArr){
    if(value>currentMax){
        currentMax=value;
        maxChar=key;
    }}
    console.log(maxChar)