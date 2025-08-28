const form = document.querySelector('[data-form]');
const input = document.querySelector('[data-enter-location]');
const temperatureDisplay = document.querySelector('.temperatureContent')

async function getTemperatureFarenheit(location) {
    let response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=293F83SDFQEK3D8ZZLSACBW2A`, {mode: 'cors'})
    let temperature = await response.json()
    console.log(temperature.currentConditions.temp)
    return temperature.currentConditions.temp
}  

async function appendToDisplay() {
    let temperature = await getTemperatureFarenheit(input.value)
    temperatureDisplay.innerText = `${temperature}° Farenheit`
}

form.addEventListener('submit',  e => {
    e.preventDefault()
    temperatureDisplay.innerText = ''
    getTemperatureFarenheit(input.value)
    appendToDisplay() 
})