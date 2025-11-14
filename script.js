function convertirTemperatura() {
    const inputElement = document.getElementById('celsiusInput');
    let celsius = inputElement.value; 

    const resultadoDiv = document.getElementById('resultado');
    
    resultadoDiv.innerHTML = ''; 

    if (celsius.trim() === "" || isNaN(+celsius)) {
        resultadoDiv.innerHTML = '<p style="color: red;">❌ Por favor, ingrese un número válido en el campo.</p>';
        alert("Por favor, ingrese un número válido en el campo.")
        return;  
    }

    const gradosCelsius = parseFloat(celsius);

    const gradosFahrenheit = (gradosCelsius * 1.8) + 32;
    const gradosKelvin = gradosCelsius + 273.15;

    resultadoDiv.innerHTML = 
        `<h2>Resultados de la Conversión (${gradosCelsius}°C)</h2>
        <ul>
            <li><strong>Fahrenheit:</strong> ${gradosFahrenheit}°F</li>
            <li><strong>Kelvin:</strong> ${gradosKelvin} K</li>
        </ul>`;
}