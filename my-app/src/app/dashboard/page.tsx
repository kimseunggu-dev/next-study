import LineChart from "./line-chart"

function BarChart() {
    return <p>Bar chart</p>
}

export default function Dashboard() {
    return (
        <>
            <h1>Dashboard</h1>
            <BarChart />
            <LineChart />
        </>
    )
}