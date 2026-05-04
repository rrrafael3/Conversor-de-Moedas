const convertButton = document.querySelector(".convert-button")
const currencySelection = document.querySelector(".currency-select")

function convertValues() {
   const inputCurrencyValue = document.querySelector(".input-currency").value
   const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
   const currencyValueConverted = document.querySelector(".currency-value")

   const dolarToday = 5.2
   const euroToday = 6.2
   const yuanToday = 0.75
   const libraToday = 6.75

   if (currencySelection.value == "dolar") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: "USD"
      }).format(inputCurrencyValue / dolarToday)
   }

   if (currencySelection.value == "euro") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
         style: "currency",
         currency: "EUR"
      }).format(inputCurrencyValue / euroToday)
   }

      if (currencySelection.value == "yuan") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("zh-CN", {
         style: "currency",
         currency: "CNY"
      }).format(inputCurrencyValue / yuanToday)
   }

 if (currencySelection.value == "libra") {
      currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
         style: "currency",
         currency: "GPB"
      }).format(inputCurrencyValue / libraToday)
   }

   currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
   }).format(inputCurrencyValue)

}

function changeCurrency() {
   const currencyName = document.getElementById("currency-name")
   const currencyImage = document.querySelector(".currency-img")

   if (currencySelection.value == "dolar") {
      currencyName.innerHTML = "Dólar Americano"
      currencyImage.src = "./assets/dolar.png"
   }

   if (currencySelection.value == "euro") {
      currencyName.innerHTML = "Euro"
      currencyImage.src = "./assets/euro.png"
   }

     if (currencySelection.value == "yuan") {
      currencyName.innerHTML = "Yuan"
      currencyImage.src = "./assets/yuan.png"
   }

   if (currencySelection.value == "libra") {
      currencyName.innerHTML = "Libra"
      currencyImage.src = "./assets/libra.png"
   }

   convertValues()

}

currencySelection.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)

