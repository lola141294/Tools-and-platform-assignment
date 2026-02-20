async function visualizeUserData() {
    // 1. Fetch data from the API
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();

    // 2. Transform the data
    // We'll map the users to get:
    // - Bar Chart: Name length per user
    // - Line Chart: Latitude vs Longitude (as a mock trend)
    const barData = data.map(user => ({
        index: user.username,
        value: user.name.length,
    }));

    // 4. Plot the Bar Chart
    const barSurface = { name: 'User Name Lengths', tab: 'Charts' };
    tfvis.render.barchart(barSurface, barData, {
        xLabel: 'Username',
        yLabel: 'Characters in Name',
        height: 300
    });

    // 5. Plot the Line Chart
    const lineSurface = { name: 'Geo-Location Distribution', tab: 'Charts' };
    tfvis.render.linechart(lineSurface, { values: [lineData], series: ['Location Trend'] }, {
        xLabel: 'Latitude',
        yLabel: 'Longitude',
        height: 300
    });
}
// Execute the function
visualizeUserData();