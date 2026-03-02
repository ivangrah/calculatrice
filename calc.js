 
        const num0 = document.getElementById("num0");
        const num1 = document.getElementById("num1");
        const num2 = document.getElementById("num2");
        const num3 = document.getElementById("num3");
        const num4 = document.getElementById("num4");
        const num5 = document.getElementById("num5");
        const num6 = document.getElementById("num6");
        const num7 = document.getElementById("num7");
        const num8 = document.getElementById("num8");
        const num9 = document.getElementById("num9");
        const num0b = document.getElementById("num0b");
        const nump = document.getElementById("nump");
        const numpl = document.getElementById("numpl");
        const nums = document.getElementById("nums");
        const numm = document.getElementById("numm");
        const numd = document.getElementById("numd");
        const operation = document.getElementById("operations");
        const result = document.getElementById("result");
        const cal = document.getElementById("cal");
        const renit = document.getElementById("renit");

        num0.addEventListener("click", () => { operation.value += "0"; });
        num1.addEventListener("click", () => { operation.value += "1"; });
        num2.addEventListener("click", () => { operation.value += "2"; });
        num3.addEventListener("click", () => { operation.value += "3"; });
        num4.addEventListener("click", () => { operation.value += "4"; });
        num5.addEventListener("click", () => { operation.value += "5"; });
        num6.addEventListener("click", () => { operation.value += "6"; });
        num7.addEventListener("click", () => { operation.value += "7"; });
        num8.addEventListener("click", () => { operation.value += "8"; });
        num9.addEventListener("click", () => { operation.value += "9"; });
        num0b.addEventListener("click", () => { operation.value += "0"; });
        nump.addEventListener("click", () => { operation.value += "."; });
        numpl.addEventListener("click", () => { operation.value += "+"; });
        nums.addEventListener("click", () => { operation.value += "-"; });
        numm.addEventListener("click", () => { operation.value += "*"; });
        numd.addEventListener("click", () => { operation.value += "/"; });

        cal.addEventListener("click", () => {
            try {
                result.value = eval(operation.value);
            } catch (e) {
                result.value = "Erreur";
            
            }
        });

        renit.addEventListener("click", () => {
            operation.value = "";
            result.value = "";
        });
