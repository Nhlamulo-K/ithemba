fetch("../data/insights/insights.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        const years = data.trend.map(function (row) {return row.year});
        const count = data.trend.map(function (row) {return row.reported_count});
        const category = data.categories.map(function (row) {return row.crime_category});
        const total = data.categories.map(function (row) {return row.total});

        const trendCanvas = document.getElementById("trend-chart");
        const categoryCanvas = document.getElementById("categories-chart");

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

        new Chart(categoryCanvas, {
            type: "pie",
            data: {
                labels: category,
                datasets: [{
                    label: "total count of offences per category",
                    data: total
                }]
            }
        })
        return console.log(data)
    })