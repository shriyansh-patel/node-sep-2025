let arr1=[1,3,5];
let arr2=[2,4,6];
let arr3=[];
for(let i=0;i<arr1.length;i++){
   if(!arr3.includes(arr1[i])){
    arr3.push(arr1[i])
   }
}
for(let i=0;i<arr2.length;i++){
   if(!arr3.includes(arr2[i])){
    arr3.push(arr2[i])
   }
}
console.log(arr3)
for(let j = 0; j<arr3.length/2;j++){
for(let i = 0; i<arr3.length-j-1;i++){
    if(arr3[i]>arr3[i+1]){
        let temp=arr3[i]
        
        arr3[i]=arr3[i+1]
        arr3[i+1]=temp
     }
     
    } console.log(arr3)
}