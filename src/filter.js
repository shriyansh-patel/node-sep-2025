let arr1=[1,2,3,4,5];
let arr2=[2,3,4];
let arr3=[];

//out = [1,5]
for(let i = 0 ; i<arr1.length;i++){
let v = arr1[i]; //1,2,3,4
let inArr2=false;
for(let j=0;j<arr2.length;j++){
    let d=arr2[j]//2
    if(v===d){
       inArr2=true; 
       break;
    }
}
if(inArr2===false)
arr3.push(v)
}
console.log(arr3)