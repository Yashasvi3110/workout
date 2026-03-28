import { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalDuration: 0,
    totalSets: 0,
    totalReps: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await API.get("/workout");
      const workouts = res.data;

      let totalSets = 0;
      let totalReps = 0;
      let totalDuration = 0;

      workouts.forEach(w => {
        totalDuration += Number(w.duration || 0);
        w.exercises?.forEach(e => {
          totalSets += Number(e.sets || 0);
          totalReps += Number(e.reps || 0);
        });
      });

      setStats({
        totalWorkouts: workouts.length,
        totalDuration,
        totalSets,
        totalReps
      });

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dashboard-container">

      {/* HEADER */}
      <div className="dashboard-header">
        <h1>Workout Summary Dashboard</h1>
        <p>Track your progress and achievements</p>
      </div>

      {/* STATS CARDS */}
      <div className="stats-grid">

        <div className="card">
          <p>Total Workouts</p>
          <h2>{stats.totalWorkouts}</h2>
        </div>

        <div className="card">
          <p>Total Duration</p>
          <h2>{stats.totalDuration} min</h2>
        </div>

        <div className="card">
          <p>Total Sets</p>
          <h2>{stats.totalSets}</h2>
        </div>

        <div className="card">
          <p>Total Reps</p>
          <h2>{stats.totalReps}</h2>
        </div>

      </div>

      {/* LOWER SECTION */}
      <div className="dashboard-bottom">

        <div className="chart-box">
          <h3>Last 7 Days Activity</h3>
          <p>Your workout frequency and duration</p>
          <div className="empty-chart">No data available</div>
        </div>

        <div className="chart-box">
          <h3>Exercise Distribution</h3>
          <p>Breakdown by exercise type</p>
          <div className="empty-chart">No workout data available</div>
        </div>

      </div>

    </div>
  );
}