var width = 500;
var height = 500;

var width2 = 900;
var svg = d3.select('svg');

var padding = { t: 60, r: 40, b: 30, l: 120 };

// Compute chart dimensions
var barChartWidth = width2 - padding.l - padding.r;
var chartHeight = height - padding.t - padding.b;

/******************************************
Compute the spacing for bar bands based on the number of cereals below
******************************************/
var barBand = barChartWidth / 74;
var barWidth = barBand * 0.7;

d3.csv("cereals.csv", function (csv) {
    for (var i = 0; i < csv.length; ++i) {
        csv[i].Calories = Number(csv[i].Calories)
        /******************************************
        Convert the rest of the cereal data
        ******************************************/
        csv[i].Protein = Number(csv[i].Protein)
        csv[i].Fiber = Number(csv[i].Fiber)
        csv[i].Fat = Number(csv[i].Fat)
        csv[i].Carb = Number(csv[i].Carb)
    }

    //console.log(csv);

    // Functions used for scaling axes +++++++++++++++
    var fatExtent = d3.extent(csv, function (row) {
        return row.Fat;
    });
    var carbExtent = d3.extent(csv, function (row) {
        return row.Carb;
    });
    var fiberExtent = d3.extent(csv, function (row) {
        return row.Fiber;
    });
    var proteinExtent = d3.extent(csv, function (row) {
        return row.Protein;
    });

    var cerealNames = csv.map(d => d.CerealName); 
    
    // Axis setup
    var xScale = d3.scaleBand().domain(cerealNames).range([0, barChartWidth]);
    var yScale = d3.scaleLinear().domain(fatExtent).range([chartHeight, 30]);

    var xScale2 = d3.scaleLinear().domain([0, proteinExtent[1]]).range([50, 470]);
    var yScale2 = d3.scaleLinear().domain(carbExtent).range([470, 30]);

    var xAxis = d3.axisBottom().scale(xScale);
    var yAxis = d3.axisLeft().scale(yScale);

    var xAxis2 = d3.axisBottom().scale(xScale2);
    var yAxis2 = d3.axisLeft().scale(yScale2);
    /******************************************
       Create your legend below
    ******************************************/
    d3.select('#LowCalorie')
        .append('circle')
        .attr('r', '5px')
        .attr('cx', '6px')
        .attr('cy', '6.5px')
        .style('stroke', 'black')
        .attr('class', 'lowCal');

    d3.select('#MedCalorie')
        .append('circle')
        .attr('r', '5px')
        .attr('cx', '6px')
        .attr('cy', '6.5px')
        .style('stroke', 'black')
        .attr('class', 'medCal');

    d3.select('#HighCalorie')
        .append('circle')
        .attr('r', '5px')
        .attr('cx', '6px')
        .attr('cy', '6.5px')
        .style('stroke', 'black')
        .attr('class', 'highCal');

    // set up cereal information fields (for a single selected cereal)
    d3.select('#Cereal')
        .append('text')
        .attr('transform', 'translate(0, 12)');
    d3.select('#Calories')
        .append('text')
        .attr('transform', 'translate(0, 12)');
    d3.select('#FatVal')
        .append('text')
        .attr('transform', 'translate(0, 12)');
    d3.select('#CarbVal')
        .append('text')
        .attr('transform', 'translate(0, 12)');
    d3.select('#FiberVal')
        .append('text')
        .attr('transform', 'translate(0, 12)');
    d3.select('#ProteinVal')
        .append('text')
        .attr('transform', 'translate(0, 12)');
    
    //Create SVGs for charts
    var chart1 = d3
        .select("#chart1")
        .append("svg:svg")
        .attr("id", "svg1")
        .attr("width", width2)
        .attr("height", 600);

    var chart2 = d3
        .select("#chart2")
        .append("svg:svg")
        .attr("id", "svg2")
        .attr("width", width)
        .attr("height", height);
   
    /******************************************
        Axis added below (add labels)
    ******************************************/

    chart1 
        .append("g")
        .attr("transform", "translate(50," + (height - 90) + ")")
        .call(xAxis) 
        .selectAll("text")
        .style("text-anchor", "start")
        .attr("transform", "translate(5, 0) rotate(55)");

    chart1 
        .append("g")
        .attr("transform", "translate(50, 0)")
        .call(yAxis)
        .append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", 6)
        .attr("dy", ".71em")
        .style("text-anchor", "end");

    chart2
        .append("g") 
        .attr("transform", "translate(0," + (width - 30) + ")")
        .call(xAxis2)
        .append("text")
        .attr("class", "label")
        .attr("x", width - 16)
        .attr("y", -6)
        .style("text-anchor", "end");

    chart2 
        .append("g") 
        .attr("transform", "translate(50, 0)")
        .call(yAxis2)
        .append("text")
        .attr("class", "label")
        .attr("transform", "rotate(-90)")
        .attr("y", 6)
        .attr("dy", ".71em")
        .style("text-anchor", "end");

    // labels for histogram 
    chart1.append('text')
        .text('Fat Percentage by Cereal')
        .attr('transform','translate(240,15)')
        .attr('class', 'label');

    chart1.append('text')
        .text('Fat')
        .attr('transform','translate(20,240) rotate (-90)')
        .attr('class', 'label');

    chart1.append('text')
        .text('Cereal Name')
        .attr('transform','translate(350,550)')
        .attr('class', 'label');

    // labels for scatterplot  
    chart2.append('text')
        .text('Protein vs Carb')
        .attr('transform','translate(240,15)')
        .attr('class', 'label');

    chart2.append('text')
        .text('Carb')
        .attr('transform','translate(15,270) rotate (-90)')
        .attr('class', 'label');

    chart2.append('text')
        .text('Protein')
        .attr('transform','translate(250,500)')
        .attr('class', 'label');

    /******************************************
            Create Bars for the Histogram
    ******************************************/

    // create all bars with CSV data
    bars = chart1.selectAll('rect');
    bars.data(csv).enter()
        .append('rect')
        .attr('height', function(d){return 410 - yScale(d.Fat)})
        .attr('width', barWidth)
        .attr('y', function(d){return yScale(d.Fat)})
        .attr('x', function(d, i){return 50 + (0.3 * barWidth) + (i * barBand)})
        .attr('class', function(d){
            if (d.Calories <= 100){
                return 'lowCal'; 
            } else if (d.Calories <= 130){
                return 'medCal';
            } else {
                return 'highCal';
            }
        }).classed('bar', true);

    /******************************************
            Create Circles for the Scatterplot
    ******************************************/
   
    // create all circles with CSV data
    circles = chart2.selectAll('circle');
    circles.data(csv).enter()
        .append('circle')
        .attr('r', '5px')
        .attr('cy', function(d){return yScale2(d.Carb)})
        .attr('cx', function(d){return xScale2(d.Protein)})
        .style('stroke', 'black')
        .attr('class', function(d){
            if (d.Calories <= 100){
                return 'lowCal'; 
            } else if (d.Calories <= 130){
                return 'medCal';
            } else {
                return 'highCal';
            }
        });
    /******************************************
            Brush Creation Code
    ******************************************/
    var brush1 = d3.brushX()
        .extent([[50, 0], [barChartWidth + 50, chartHeight]])
        .on("start", brushstart1)
        .on("brush", highlightBrushedBars)
        .on("end", displayValues1);

    var brush2 = d3.brush()
        .extent([[0, 0], [width, height]])
        .on("start", brushstart2)
        .on("brush", highlightBrushedCircles)
        .on("end", displayValues2);

    chart1.append('g').attr('id', 'brush1').call(brush1);

    chart2.append('g').attr('id', 'brush2').call(brush2);

    /******************************************
            Brush Event Listeners 
    ******************************************/

    // brushstart - clear any old brushes and setup the new brush
    function brushstart1() {
        console.log('start 1')
        // reset other brush
        d3.select("#brush2").call(brush2.move, null);
        // set all data to gray
        d3.select("#chart2").selectAll("circle").attr("class", "non_brushed");
        d3.select("#chart1").selectAll(".bar").attr("class", "bar non_brushed");        
    }

    function brushstart2() {
        console.log('start 2')
        // reset other brush
        d3.select("#brush1").call(brush1.move, null);
        // set all data to gray 
        d3.select("#chart2").selectAll("circle").attr("class", "non_brushed");
        d3.select("#chart1").selectAll('.bar').attr("class", "bar non_brushed");
    }

    // highlightBrushedCircles - the actual brushing occurs here, hide any 
    // circles that that are outside the bounds of the brush's bounds
    function highlightBrushedCircles() {
        // Get the extent or bounding box of the brush event, this is a 2x2 array
        var e = d3.event.selection;

        if(e) {
            //Select the instance of brush selection (access coordinates of the selection area)
            var coords2 = d3.brushSelection(this);
            var xMin = coords2[0][0];
            var yMin = coords2[0][1];
            var xMax = coords2[1][0];
            var yMax = coords2[1][1];

            // select circles
            circles = d3.select("#chart2").selectAll("circle");

            //Revert circles to initial style
            circles.attr("class", "non_brushed");

            // filter for circles that are within range; set class based on calorie data 
            var selectedCircles = circles.filter(function(d) {
                return (xScale2(d.Protein) >= xMin && xScale2(d.Protein) <= xMax)
                     && (yScale2(d.Carb) >= yMin && yScale2(d.Carb) <= yMax);
            })
            selectedCircles.attr('class', function(d){
                if (d.Calories <= 100){
                    return 'lowCal'; 
                } else if (d.Calories <= 130){
                    return 'medCal';
                } else {
                    return 'highCal';
                }
            });
            
            // select bars
            bars = d3.select("#chart1").selectAll(".bar");
            //Revert bars to initial style
            bars.attr("class", "bar non_brushed");

            // filter for bars that are within range on scatterplot; set class based on calorie data 
            var selectedBars = bars.filter(function(d) {
                return (xScale2(d.Protein) >= xMin && xScale2(d.Protein) <= xMax)
                     && (yScale2(d.Carb) >= yMin && yScale2(d.Carb) <= yMax);
            })
            selectedBars.attr('class', function(d){
                    if (d.Calories <= 100){
                        return 'lowCal'; 
                    } else if (d.Calories <= 130){
                        return 'medCal';
                    } else {
                        return 'highCal';
                    }
                }).classed('bar', true);
            checkForSingle('brush2', xMin, xMax, yMin, yMax);
        }
    }

    // highlightBrushedBar - this is where the brushing is done for the bars-side
    function highlightBrushedBars() {
        // Get the extent or bounding box of the brush event, this is a 2x2 array
        var e = d3.event.selection;

        if(e) {
            //Select the instance of brush selection (access coordinates of the selection area)
            var coords1 = d3.brushSelection(this);
            var xMin = coords1[0] - 50;
            var xMax = coords1[1] - 50;

            // select bars
            bars = d3.select("#chart1").selectAll(".bar");

            //Revert bars to initial style
            bars.attr("class", "bar non_brushed");

            // filter for bars that are within range on histogram; set class based on name data 
            var selectedBars = bars.filter(function(d) {
                return (xScale(d.CerealName)+(0.5*barBand) <= xMax && xScale(d.CerealName)+(0.5*barBand) >= xMin)
            }).attr('class', function(d){
                if (d.Calories <= 100){
                    return 'lowCal'; 
                } else if (d.Calories <= 130){
                    return 'medCal';
                } else {
                    return 'highCal';
                }
            }).classed('bar', true);
            
            // select circles
            circles = d3.select("#chart2").selectAll("circle");

            //Revert circles to initial style
            circles.attr("class", "non_brushed");

            // filter for circles that are within range on histogram; set class based on name data 
            var selectedCircles = circles.filter(function(d) {
                return (xScale(d.CerealName)+(0.5*barBand) <= xMax && xScale(d.CerealName)+(0.5*barBand) >= xMin)
            }).attr('class', function(d){
                if (d.Calories <= 100){
                    return 'lowCal'; 
                } else if (d.Calories <= 130){
                    return 'medCal';
                } else {
                    return 'highCal';
                }
            });
            checkForSingle('brush1', xMin, xMax, 0, 0);
        }

    }

    // displayValues - clean up the brush if its been cleared by the user, 
    // bring back any hidden circles
    function displayValues1() {
        // If there is no longer an extent or bounding box then the brush has been removed
        if(d3.event.selection == null) {
            console.log('clear 1');
            // select all non brushed bars of chart 1 and set their classes back accordingly (with bar class)
            d3.select('#chart1').selectAll(".non_brushed")
                .attr('class', function(d){
                    if (d.Calories <= 100){
                        return 'lowCal'; 
                    } else if (d.Calories <= 130){
                        return 'medCal';
                    } else {
                        return 'highCal';
                    }
                }).classed('bar', true);
                
            // select all non brushed circles of chart 2 and set their classes back accordingly 
            d3.select('#chart2').selectAll(".non_brushed")
                .attr('class', function(d){
                    if (d.Calories <= 100){
                        return 'lowCal'; 
                    } else if (d.Calories <= 130){
                        return 'medCal';
                    } else {
                        return 'highCal';
                    }
                })
        }

    }

    function displayValues2() {
        // If there is no longer an extent or bounding box then the brush has been removed
        if(d3.event.selection == null) {
            console.log('clear 2');

            // select all non brushed bars of chart 1 and set their classes back accordingly (with bar class)
            d3.select('#chart1').selectAll(".non_brushed")
                .attr('class', function(d){
                    if (d.Calories <= 100){
                        return 'lowCal'; 
                    } else if (d.Calories <= 130){
                        return 'medCal';
                    } else {
                        return 'highCal';
                    }
                }).classed('bar', true);
                
            // select all non brushed circles of chart 2 and set their classes back accordingly 
            d3.select('#chart2').selectAll(".non_brushed")
                .attr('class', function(d){
                    if (d.Calories <= 100){
                        return 'lowCal'; 
                    } else if (d.Calories <= 130){
                        return 'medCal';
                    } else {
                        return 'highCal';
                    }
                })
        }

    }

    function checkForSingle(flag, xMin, xMax, yMin, yMax){
        // filtered data based on current selection 
        var filteredList;

        // in brush one case (on bar chart)
        if (flag === 'brush1'){
            filteredList = csv.filter(function(d) { // use bar chart metrics for selection inclusion 
                return (xScale(d.CerealName)+(0.5*barBand) <= xMax && xScale(d.CerealName)+(0.5*barBand) >= xMin);
            })
        } else { // in brush two case (on scatterplot)
            filteredList = csv.filter(function(d) { // use scatterplot metrics for selection nclusion 
                return (xScale2(d.Protein) >= xMin && xScale2(d.Protein) <= xMax)
                     && (yScale2(d.Carb) >= yMin && yScale2(d.Carb) <= yMax);
            })
        }

        // in any case, clear 
        clearInfo();

        // if only one single selected item
        if (filteredList.length == 1){
            newInfo(filteredList[0]);
        }
    }
});

function clearInfo(){
    // clear all the values in information section
    d3.select('#chart4').selectAll('text').text('');
    d3.select('#chart5').selectAll('text').text('');
}

function newInfo(singleCereal){
    // set the text for each HTML element to be value of the single cereal 
    d3.select('#Cereal').select('text').text(singleCereal.CerealName);
    d3.select('#Calories').select('text').text(singleCereal.Calories);
    d3.select('#FatVal').select('text').text(singleCereal.Fat);
    d3.select('#CarbVal').select('text').text(singleCereal.Carb);
    d3.select('#FiberVal').select('text').text(singleCereal.Fiber);
    d3.select('#ProteinVal').select('text').text(singleCereal.Protein);
}