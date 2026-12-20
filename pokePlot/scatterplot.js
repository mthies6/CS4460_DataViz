// **** Your JavaScript code goes here ****

// Load the data
d3.csv('PokemonExtended.csv').then(function(data) {
    // Convert attack, defense, and speed values to numbers
    data.forEach(d => {
        d.attack = +d.Attack;
        d.defense = +d.Defense;
        d.speed = +d.Speed;
    });

    // **** Functions to call for scaled values ****

    function scaleAttack(attack) {
        return attackScale(attack);
    }

    function scaleDefense(defense) {
        return defenseScale(defense);
    }

    function scaleSpeed(speed) {
        return speedScale(speed);
    }
    

    // **** Start of Code for creating scales for axes and data plotting****

    var attackScale = d3.scaleLinear()
        .domain(d3.extent(data, d => d.attack))
        .range([60, 700]);

    var defenseScale = d3.scaleLinear()
        .domain(d3.extent(data, d => d.defense))
        .range([340, 20]);

    // Scale for the speed attribute, mapping to a radius range
    var speedScale = d3.scaleLinear()
        .domain(d3.extent(data, d => d.speed))
        .range([3, 10]);

    var svg = d3.select('svg');

    // **** End of Code for creating scales for axes and data plotting****

    // Create a tooltip div that is initially hidden
	var tooltip = d3.select('body').append('div')
        .attr('class', 'tooltip')
        .style('position', 'absolute')
        .style('background-color', 'white')
        .style('border', '1px solid black')
        .style('padding', '5px')
        .style('border-radius', '5px')
        .style('opacity', 0); // Start with opacity 0 to keep it hidden

    // X-axis - Append to svg (axis and label)
    svg.append('g')
        .attr('class','x axis')
        .attr('transform', 'translate(-2,345)')
        .call(d3.axisBottom(attackScale));
    
    svg.append('text')
        .text('Attack')
        .attr('class', 'label')
        .attr('transform','translate(375,375)');

    // Y-axis - Append to svg (axis and label)
    svg.append('g')
        .attr('class','y axis')
        .attr('transform', 'translate(55)')
        .call(d3.axisLeft(defenseScale));

    svg.append('text')
        .text('Defense')
        .attr('class', 'label')
        .attr('transform','translate(10,170) rotate(90)');

    // Title - Append to svg
    svg.append('text')
        .text('Pokemon Attack vs. Defense')
        .attr('class', 'title')
        .attr('transform', 'translate(360, 20)');
    
    // Plot the points & scale radius by speed - Enter and append
    circles = svg.selectAll('circle')
        .data(data)
        .enter()
        .append('circle')
        .attr('cx', function(d){return scaleAttack(d.attack);})
        .attr('cy', function(d){return scaleDefense(d.defense);})
        .attr('r', function(d){return scaleSpeed(d.speed);})
        .style('fill', function(d){
            return d.speed > 100 ? '#FFD32D' : 'steelblue';
        })
        .style('opacity', 0.7);

    circles.on('mouseover', function(event, i) {
			const d = data[i]; // Use 'i' as an index to access the correct object
			const cx = +scaleAttack(d.attack) + 20;// TO-DO: Get the x-position for the tooltip
			const cy = scaleDefense(d.defense); // TO-DO: Get the y-position for the tooltip
            // TO-DO: Style the tooltip correctly.
            tooltip.style('opacity', 1)
            .style('top', `${cy}px`)
            .style('left', `${cx + 40}px`)
            .append('p')
            .text(d.Name)
            .style('font-weight', 'bold')
            .style('margin', 0)
            .append('p')
            .text(`Type 1: ${d['Type 1']}`)
            .style('font-weight', 'normal')
            .style('margin', 0);

            circles.style('opacity', function(c){
                return (c['Type 1'] == d['Type 1'] || c['Type 2'] == d['Type 1']) ? 1 : 0.2;
            })

            if (d['Type 2']){
                tooltip.append('p')
                .text(`Type 2: ${d['Type 2']}`)
                .style('font-weight', 'normal')
                .style('margin', 0);

                circles.style('opacity', function(c){
                    return (c['Type 1'] == d['Type 2'] || c['Type 2'] == d['Type 2']
                       || c['Type 1'] == d['Type 1'] || c['Type 2'] == d['Type 1']
                    ) ? 1 : 0.2;
                });
            }
            
		}).on('mouseout', function() {
			// TO-DO: Hide the tooltip when not hovering
            tooltip.style('opacity', 0);
            tooltip.selectAll('p').remove();
            circles.style('opacity', 0.7);
		});
});
