fetch("../data/insights/insights.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        return console.log(data)
    })