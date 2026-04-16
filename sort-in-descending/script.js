function sortInDescending(arr){
  return arr.sort((a, b) => b - a);
}

let newArr = sortInDescending([5, 2, 11, 30, 22]);

console.log(newArr);
