
let tip =0
let one = document.querySelector("#one")
let two = document.querySelector("#two")
let three = document.querySelector("#three")
let four = document.querySelector("#four")
let five = document.querySelector("#five")
let six = document.querySelector("#six")
one.addEventListener("click", () => {
    tip = one.textContent
})
two.addEventListener("click", () => {
  tip = Number(two.textContent)

})
three.addEventListener("click", () => {
  tip =Number( three.textContent)
})
four.addEventListener("click", () => {
  tip =Number( four.textContent)
})
five.addEventListener("click", () => {
  tip =Number( five.textContent)
})
six.addEventListener("click", () => {
  tip = Number(six.textContent)
})

function Check(){

let f_bill =Number( document.querySelector("#f-bill").value)
let f_people = Number(document.querySelector("#final-p").value)
console.log("tip:  ",Number(tip))
console.log("Fbill",f_bill)
console.log("people",f_people)
  
let final_tip=(f_bill*tip)/100
document.querySelector("#Final-tip").textContent=final_tip.toFixed(2)
let final_bill=f_bill+Number(final_tip)
let split_bill=final_bill/f_people
document.querySelector("#Final-bill_amout").textContent=split_bill.toFixed(2)
document.querySelector("#check").style.display="none"
document.querySelector("#resest").style.display="block"
}

function reset(){
   location.reload(true);
}