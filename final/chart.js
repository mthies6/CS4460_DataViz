/*
    global variables and functions 
*/
var svgWidth = 1000;
var svgHeight = 700;
var padding = {t: 10, r: 300, b: 100, l: 50};
var chartWidth = svgWidth - (padding.l + padding.r);
var chartHeight = svgHeight - (padding.t + padding.b);
var barBottom = chartHeight - 60;

// need to be global
var chartGroup;
var yScale;
var xScale;

// bar spacing
var barBand = chartWidth / 4;
var barWidth = barBand * 0.7;

// default category displayed
var currentCategory = 'Total';
var categoryItems;

// called when new category is selected
function onCategoryChange() {
    var input = d3.select('#category').node();
    currentCategory = input.options[input.selectedIndex].value;
    updateChart();
}

/*
    code ran after loading data
*/
d3.csv("whydidntvote.csv", function (csv) {
    // check data 
    //console.log(csv);
    categoryItems = csv;

    // select svg group
    chartGroup = d3.select('svg').append('g').attr('transform', 'translate('+[padding.l, padding.t]+')');

    // data pre-processing
    for (var i = 0; i < csv.length; ++i) {
        //sum for row
        csv[i].number = Number(csv[i].number);

        var multfactor = csv[i].number/100;

        //reasons (percentage values to numbers)
        csv[i].Out_of_town = Number(csv[i].Out_of_town) * multfactor;
        csv[i].Forgot = Number(csv[i].Forgot) * multfactor;
        csv[i].COVID_concerns = Number(csv[i].COVID_concerns) * multfactor;
        csv[i].Illness_disability = Number(csv[i].Illness_disability) * multfactor;
        csv[i].Not_interested = Number(csv[i].Not_interested) * multfactor;
        csv[i].Busy_conflict = Number(csv[i].Busy_conflict) * multfactor;
        csv[i].Transportation_problems = Number(csv[i].Transportation_problems) * multfactor;
        csv[i].Not_like_candidates_or_campaign = Number(csv[i].Not_like_candidates_or_campaign) * multfactor;
        csv[i].Registration_problems = Number(csv[i].Registration_problems) * multfactor;
        csv[i].Bad_weather = Number(csv[i].Bad_weather) * multfactor;
        csv[i].Inconvenient_polling_place = Number(csv[i].Inconvenient_polling_place) * multfactor;
        csv[i].Other = Number(csv[i].Other) * multfactor;
        csv[i].Dont_know_refused = Number(csv[i].Dont_know_refused) * multfactor;
    }

    // color key information
    var colorkey = chartGroup.append('g').attr('transform','translate(720,50)');
    colorkey.append('text').text('Reasons:').attr('class', 'label');
    var keys = Object.keys(categoryItems[0]).slice(1, 14).reverse();
    var keyText = ["Don't know or refused to answer", "Other", "Inconvenient polling place", 
        "Bad weather", "Registration problems", "Did not like candidates/campaigns", 
        "Transportation problems", "Busy/schedule conflict", "Not interested", "Illness or disability", 
        "COVID-19 Concerns", "Forgot", "Out of town"];

    // colors themselves
    colorkey.selectAll('circle').data(keys).enter()
        .append('circle')
        .attr('r', '5px')
        .attr('cx', '6px')
        .attr('cy', (d,i) => {return (i*20) + 20})
        .style('stroke', 'black')
        .attr('class', function(d, i){
            return keys[i];
        })
    // color labels
    colorkey.selectAll('.keyText').data(keyText).enter()
        .append('text')
        .attr('class', 'keyText')
        .text(d=>d)
        .attr('x', 15)
        .attr('y', (d,i) => {return (i*20) + 24});

    // y axis label
    chartGroup.append('text')
        .text('Number of Registered Voters')
        .attr('transform','translate(0,380) rotate (-90)')
        .attr('class', 'label');
    // x axis label
    d3.select("svg").append('text').attr('transform', 'translate(370,580)').text('Category Items').attr('class', 'label');
    
    // initialize
    updateChart();
});

function updateChart() {
    //remove prev axis/bars
    chartGroup.selectAll('.yAxis').remove();
    chartGroup.selectAll('.xAxis').remove();
    chartGroup.selectAll('.bar').remove();

    // filter data based on selected category
    var filtered = categoryItems.filter(d => (d.Category === currentCategory));
    var categories = filtered.map(d=>d.ID);
    var shift = 324/categories.length; // calculate shift from 0 depending on number of category items

    // dynamic scales/axes depending on current view
    yScale = d3.scaleLinear().domain([0, d3.max(filtered.map(d=>d.number))]).range([barBottom, 30]);
    var leftAxis = d3.axisLeft(yScale).ticks(13);
    chartGroup.append('g')
        .attr('class', 'yAxis')
        .attr('transform', 'translate(50,0)')
        .call(leftAxis);

    xScale = d3.scaleBand().domain(categories).range([0, chartWidth]);
    var bottomAxis = d3.axisBottom(xScale);
    chartGroup.append('g')
        .attr('class', 'xAxis')
        .attr('transform', 'translate(50,' + barBottom + ')')
        .call(bottomAxis);
    
    // bar stacking stuff
    // keys are all the types of percentage values (exclude total number and category/ID)
    var keys = Object.keys(categoryItems[0]).slice(1, 14);
    var stack = d3.stack().keys(keys)(filtered) // align keys with data 

    // select all bars
    bars = chartGroup.selectAll('.bar').data(stack);
    console.log(bars);
    bars.enter()
        .append('g') //group for each response type
        .attr('class', function(d, i){ // set rectangle color based on response type
            return 'bar ' + keys[i];
        })
        .selectAll('rect') // rectangle for each response type in the stack
        .data(d => d) // for each [start, end] of data in this stack
        .enter()
        .append('rect') // make a rectangle
        .attr('width', barWidth)
        .attr('height', (d,i) => {
            return yScale(d[0]) - yScale(d[1]); // rectangle should stretch from [start,end]
        })
        .attr('x', function(d, i){return shift + xScale(categories[i]) + (i * -1.5)}) //calculate x based on which category is chosen
        .attr('y', (d) => yScale(d[1]));
}