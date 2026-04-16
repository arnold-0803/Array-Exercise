function copySorted(arr){
  let copy = structuredClone(arr);

  return copy.sort((a, b) => a - b);
}

console.log(structuredClone(["HTML", "JavaScript", "CSS"]));
