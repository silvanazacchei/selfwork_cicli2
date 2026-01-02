let acc = 0;
let count = 0;

for(let i = 1; i <= 20; i++){
    if(i % 2 ==0){
        console.log(i);
        
    }else {
        acc = acc+i
        count ++

    }
}
console.log(`acc = ${acc}`);
console.log(`count = ${count}`);
console.log(`media = ${acc / count}`);

