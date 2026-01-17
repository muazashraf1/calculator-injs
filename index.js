const btns = document.querySelectorAll(".btn");
const inp = document.querySelector("input");

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.innerText;

    // inp.value += val

    if (val === "=") {
      if (inp.value.includes("%")) {
        // console.log("helo");
        // inp.value = inp.value.split("");
        // let val1 = inp.value;
        const operators = ["*", "-", "+", "/"];
        let operator = "";
        let firstVal = "";
        let secondVal = "";
        let res = "";

        for (let i = 0; i < inp.value.length; i++) {
          if (operators.includes(inp.value[i])) {
            operator = inp.value[i];
            firstVal = Number(inp.value.slice(0, i));
            secondVal = Number(inp.value.slice(i + 1, inp.value.length - 1));

            // console.log(operator);
            // console.log(firstVal);
            // console.log(secondVal);
          }
        }

        // 100-(20/100) * 100

        // operator = "-"
        // firstVal = "100"
        // secondVal = "20"

        // res = eval(firstVal+operator (secondVal / firstVal) * 100)

        console.log("firstVal:", firstVal);
        console.log("operator: ", operator);
        console.log("secondVal: ", secondVal);
        console.log("multiply: ", (secondVal / 100) * firstVal);

        res = eval(`${firstVal} ${operator} ${(secondVal / 100) * firstVal}`);

        inp.value = res;
        console.log(res);

        // console.log(val1);
      } else {
        inp.value = eval(inp.value);
      }
    } else if (val === "AC") {
      inp.value = "";
    } else if (val === "C") {
      inp.value = inp.value.slice(0, -1);
    } else {
      inp.value += val;
    }
  });
});
