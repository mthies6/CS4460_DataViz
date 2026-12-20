// Global function called when select element is changed
function onCategoryChanged() {
    var select = d3.select('#categorySelect').node();
    // Get current value of select element
    currentCategory = select.options[select.selectedIndex].value;
    // Update chart with the selected category of temperatures
    updateChart();
}

// This function converts strings to numeric temperatures during data preprocessing
function dataPreprocessor(row) {
    return {
        country: row.Country,
        continent: row.Continent,
        temperature: +row['Average Temperature (°C)']
    };
}

var svg = d3.select('svg');

// Get layout parameters
var svgWidth = +svg.attr('width');
var svgHeight = +svg.attr('height');

var padding = {t: 60, r: 40, b: 30, l: 120};

// Compute chart dimensions
var chartWidth = svgWidth - padding.l - padding.r;
var chartHeight = svgHeight - padding.t - padding.b;

// Create a group element for appending chart elements
var chartG = svg.append('g')
    .attr('transform', 'translate('+[padding.l, padding.t]+')');

// Compute the spacing for bar bands based on the number of countries (20 in this case)
var barBand = chartHeight / 20;
var barHeight = barBand * 0.7;

var countries;

var cutoff = 0;
var currentCategory = 'all-continents';

d3.csv('countries_avg_temp.csv', dataPreprocessor).then(function(dataset) {
    // Create global variables here and initialize the chart

    countries = dataset        

    // **** Your JavaScript code goes here ****

    tempScale = d3.scaleLinear()
        .domain([0, d3.max(countries, function(d) {return d.temperature})])
        .range([0, chartWidth]);
    
    // there were no axes so i added them here
    let bottomAxis = d3.axisBottom(tempScale).ticks(6).tickFormat(function(d){return `${d}C`});
    let topAxis = d3.axisTop(tempScale).ticks(6).tickFormat(function(d){return `${d}C`});

    chartG.append('g')
        .attr('class','x axis')
        .attr('transform', 'translate(0,410)')
        .call(bottomAxis);

    chartG.append('g')
        .attr('class','x axis')
        .attr('transform', 'translate(0,-10)')
        .call(topAxis);
    
    // chart title
    chartG.append('text')
        .text('Average Temperature (C) for Countries')
        .attr('transform', 'translate(150, -40)');
    
    let button = d3.select('#main').select('form')
        .append('p')
        .append('button')
        .style("border", "1px solid black")
        .attr('type', 'button')
        .text('Apply Cutoff')
        .on('click', function() {
            cutoff = d3.select('#cutoff').node().value;
            updateChart();
        });

    let reset = d3.select('#main').select('form')
        .append('p')
        .append('button')
        .style("border", "1px solid black")
        .attr('type', 'button')
        .text('Reset Cutoff')
        .on('click', function() {
            cutoff = 0;
            d3.select('#cutoff').node().value = '';
            updateChart();
        });
    // Update the chart for all countries to initialize
    updateChart();
});

function updateChart() {
    // Create a filtered array of countries based on the filterKey
    var filteredCountries;

    if (currentCategory === 'all-continents')
        filteredCountries = countries.filter(d => (d.continent !== currentCategory && d.temperature >= cutoff));
    else filteredCountries = countries.filter(d => (d.continent === currentCategory && d.temperature >= cutoff));

    //filteredCountries = filteredCountries.filter(d => d.temperature >= cutoff);
    // **** Draw and Update your chart here ****

    // select all bars
    bars = chartG.selectAll('.bar').data(filteredCountries, function(d){return d});
    // append any new bar data
    bars.enter()
        .append('rect')
        .attr('width', function(d){return tempScale(d.temperature)})
        .attr('height', barHeight)
        .attr('class', 'bar')
        .attr('y', function(d, i){return i * barBand})
        .attr('x', 0);
        
    // update any remaining bar data
    bars.attr('y', function(d, i){return i * barBand})
        .attr('width', function(d){return tempScale(d.temperature)})
    // remove bar elements w no data
    bars.exit().remove();

    // select all text
    countryLabels = chartG.selectAll('.country-label').data(filteredCountries, function(d){return d})
    // append any new label data
    countryLabels.enter()
        .append('text')
        .text(function(d){return d.country})
        .attr('x', -8)
        .attr('y', function(d, i){return (i * barBand) + barBand/2})
        .attr('class', 'country-label')
        .attr('text-anchor', 'end');
    // update remaining label data
    countryLabels.text(function(d){return d.country})
    // remove label elements w no data
    countryLabels.exit().remove();
}

// Remember code outside of the data callback function will run before the data loads