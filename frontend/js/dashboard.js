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
        return console.log(data)
    })