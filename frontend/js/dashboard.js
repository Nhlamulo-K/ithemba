fetch("../data/insights/insights.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        const years = data.trend.map(function (row) {
            return row.year
        });
        const count = data.trend.map(function (row) {
            return row.reported_count
        });

        const trendCanvas = document.getElementById("trend-chart");

        new Chart(trendCanvas, {
            type: "line",
            data: {
                labels: years,
                datasets: [{
                    label: "Sexual offences reported per year",
                    data: count
                }]
            }
        });
        return console.log(data)
    })