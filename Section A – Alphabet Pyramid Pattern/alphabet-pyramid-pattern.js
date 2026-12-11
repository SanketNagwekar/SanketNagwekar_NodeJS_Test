let n = 4;

for (let i = 1; i <= n; i++) {
  let str = "";

  for (let s = 1; s <= n - i; s++) {
    str += " ";
  }

  for (let j = 0; j < i; j++) {
    str += String.fromCharCode(65 + j);
  }

  for (let j = i - 2; j >= 0; j--) {
    str += String.fromCharCode(65 + j);
  }

  console.log(str);
}
