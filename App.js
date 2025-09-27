const inputEl = document.getElementById("input")
const spanEl = document.getElementById("span2")
const computernumber = document.getElementById("span3")
const span4El = document.getElementById("span4")
const result = document.getElementById("result")
const flipcard = document.getElementById("flipcard")
const errormesg = document.getElementById("error")

function Click() {

    let generate = Math.ceil(Math.random() * 5);
    // let generate = '4'

    if (inputEl.value == "") {
        errormesg.style.color = "yellow"
        errormesg.innerText = "Enter Number First!"

        setTimeout(() => {
            errormesg.style.color = "white"
            errormesg.innerText = "Choose One number Between 1 To 5"
        }, 2000)
    } else {

        if (parseInt(inputEl.value) === generate) {
            flipcard.style.transform = "rotateY(180deg)"
            flipcard.style.transition = "3s"
            result.innerText = 'You Win'
            span4El.innerText = 'You Win'

            setTimeout(() => {
                flipcard.style.transform = "rotateY(0deg)"
                flipcard.style.transition = "3s"
                inputEl.value = ""
                computernumber.innerText = ""
                spanEl.innerText = ""
                span4El.innerText = ""
            }, 4000)
        } else {
            flipcard.style.transform = "rotateY(180deg)"
            flipcard.style.transition = "3s"
            result.innerText = 'You Lose "Try Again"'
            span4El.innerText = 'You Lose "Try Again"'

            setTimeout(() => {
                flipcard.style.transform = "rotateY(0deg)"
                flipcard.style.transition = "3s"
                inputEl.value = ""
                computernumber.innerText = ""
                spanEl.innerText = ""
                span4El.innerText = ""

            }, 4000)
        }

        computernumber.innerText = generate
        spanEl.innerText = inputEl.value
        inputEl.value = ''
    }
}