fetch("../data/insights/insights.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        const years = data.trend.map(function (row) {return row.year});
        const count = data.trend.map(function (row) {return row.reported_count});
        const category = data.categories.map(function (row) {return row.crime_category});
        const total = data.categories.map(function (row) {return row.total});
        const provinces = data.summary.map(function (row) {return row.province});
        const provCount = data.summary.map(function (row) {return row.reported_count});

        const trendCanvas = document.getElementById("trend-chart");
        const categoryCanvas = document.getElementById("categories-chart");
        const summaryCanvas = document.getElementById("summary-chart")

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
            },
            plugins: [ChartDataLabels],
            options: {
                plugins: {
                    datalabels: {
                        formatter: function (value, context) {
                            const total = context.chart.data.datasets[0].data.reduce(function (sum, n) {
                                return sum + n;
                            }, 0);
                            return ((value / total) * 100).toFixed(1) + "%"
                        }
                    }
                }
            }
        })

        new Chart(summaryCanvas, {
            type: "bar",
            data: {
                labels: provinces,
                datasets: [{
                    label: "Sexual offences reported, 2020-2025, per province",
                    data: provCount
                }]
            }
        })
        return console.log(data)
    })