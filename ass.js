const count = document.querySelector("#count")
const btnone = document.querySelector("#btnone")
const btntwo = document.querySelector("#btntwo")
const btnthree = document.querySelector("#btnthree")
const ten = document.querySelector(".ten")
const twenty = document.querySelector(".twenty")
const thirty = document.querySelector(".thirty")
const fourty = document.querySelector(".fourty")
const hundred= document.querySelector(".hundred")

console.log(count, btnone, btntwo, btnthree)


let countvaleu = 0

btnone.addEventListener("click", () => {

    countvaleu ++
    count.innerHTML = countvaleu
    if(countvaleu === 10){
    count.style.color= "red"
}else{
     count.style.color= "black"
    
}
      if(countvaleu === 10){
    ten.style.display = "block"
  }
  else{
    ten.style.display = "none"
  }
  if(countvaleu === 20){
    twenty.style.display = "block"
  }else{
    twenty.style.display = "none"
  }
  if(countvaleu === 30){
    thirty.style.display = "block"
  }else{
    thirty.style.display = "none"
  }
  if(countvaleu === 40){
    fourty.style.display = "block"
  }else{
    fourty.style.display = "none"
  }
  if(countvaleu === 100){
    hundred.style.display = "block"
  }else{
    hundred.style.display = "none"
  }


      })

      

btntwo.addEventListener("click", () => {
    if(countvaleu > 0){
           countvaleu --
    count.innerHTML = countvaleu

    }
    if(countvaleu === 10){
    count.style.color= "red"
}else{
     count.style.color= "black"
 
   } 

   if(countvaleu === 10){
    ten.style.display = "block"
  }
  else{
    ten.style.display = "none"
  }
  if(countvaleu === 20){
    twenty.style.display = "block"
  }else{
    twenty.style.display = "none"
  }
  if(countvaleu === 30){
    thirty.style.display = "block"
  }else{
    thirty.style.display = "none"
  }
  if(countvaleu === 40){
    fourty.style.display = "block"
  }else{
    fourty.style.display = "none"
  }
  if(countvaleu === 100){
    hundred.style.display = "block"
  }else{
    hundred.style.display = "none"
  }
})


btnthree.addEventListener("click", () => {
    countvaleu= 0
    count.innerHTML = countvaleu
    
})