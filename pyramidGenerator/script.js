
let star = '#';
let startCount = 1;

for (let i = startCount; i <= 5; i++){
    let space = ' '.repeat(5-i);
    let pyramid = star.repeat(2 * i - 1) ;
    console.log(space+pyramid);
}