const rateBtns = document.querySelectorAll(".rate-btn")
const submitBtn = document.getElementById("submit-btn")
const ratingState = document.querySelector(".rating-state")
const thanksCard = document.querySelector(".thanks-card")
const rateNumber = document.getElementById("rate-number")

let selectedRating = null

rateBtns.forEach(button => {
    button.addEventListener("click", () => {
        rateBtns.forEach(btn => btn.classList.remove("active"))

        button.classList.add("active")

        selectedRating = button.textContent
    })
})

submitBtn.addEventListener("click", () => {
    if (selectedRating === null) return
    rateNumber.textContent = selectedRating

    ratingState.classList.add("hidden")
    thanksCard.classList.remove("hidden")
})