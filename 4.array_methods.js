let nums =[10,11,12,13,14,15,16,17,18,19,20]
let oddNums=nums.map(n=> n % 2 !== 0)
let cubeNums = oddNums.map(n=> n *n*n)
console.log(oddNums)
console.log(cubeNums)