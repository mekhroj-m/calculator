const input = document.getElementById("input")

function showToDisplay(param){
    input.value += input.value = param
}

function clearDisplay(){
    input.value = ""
}

function finalRes(){
    const evaluated = input.value
    const result = eval(evaluated)
    input.value = result 
}