let a = document.getElementById('n1')
let b = document.getElementById('n2')
let res= 0

function add(){
    let f = a.value
    let s = b.value
    res = Number(f) + Number(s)
    document.getElementById('result').innerText = res
}
function sub(){
    let f = a.value
    let s = b.value
    res = Number(f) - Number(s)
    document.getElementById('result').innerText = res
}
function mul(){
    let f = a.value
    let s = b.value
    res = Number(f) * Number(s)
    document.getElementById('result').innerText = res
}
function div(){
    let f = a.value
    let s = b.value
    res = Number(f) / Number(s)
    document.getElementById('result').innerText = res
}
