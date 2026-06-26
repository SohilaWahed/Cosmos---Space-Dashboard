export function setDateInput(inputDate) {

  const date = new Date()
  const today = date.toISOString().split('T')[0]
  inputDate.value = today
  inputDate.max = today

}

export function setDateSpan(date , spanInput) {

  const todayformula = new Date(date).toLocaleDateString('en-US', {
    month: "short",
    day: 'numeric',
    year: 'numeric'
  })

  spanInput.textContent = todayformula

}