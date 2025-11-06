'use client';
import React from 'react';
import Chart from 'react-apexcharts';

export function AnalyticsCardChart() {
  const [state, setState] = React.useState({
    options: {
      chart: {
        id: 'area-datetime',
        type: 'area', // Keep as area chart
        toolbar: { show: false }, // Hide toolbar
        animations: { enabled: false }, // Optional: Disable animations for cleaner UI
      },
      xaxis: {
        categories: ['12:00Am', '3:00Am', '4:00Am', '5:00Am', '6:00Am', '7:00Am', '8:00Am'],
        axisBorder: { show: true }, // Show x-axis line
        axisTicks: { show: false }, // Hide ticks
        tooltip: { enabled: false }, // Disable tooltips (red box)
        labels: { style: { colors: '#333' } }, // Customize label color
      },
      yaxis: {
        min: 0,
        max: 10,
        tickAmount: 2,
        labels: {
          formatter: (val) => val.toString().padStart(2, '0'),
          style: { colors: '#333' }, // Customize label color
        },
      },
      markers: {
        size: 0, // Hide data point markers (red dots)
        hover: { size: 0 }, // Ensure no markers appear on hover
      },
      legend: { show: true }, // Hide legend
      grid: { show: true }, // Hide grid lines (blue boxes)
      fill: {
        type: 'gradient', // Optional: Gradient fill (adjust as needed)
        gradient: {
          shadeIntensity: 0,
          opacityFrom: 0.4,
          opacityTo: 0,
          colorStops: [
            {
              offset: 0,
              color: '#CA202630',
              opacity: 1,
            },
            {
              offset: 100,
              color: '#CA202610',
              opacity: 1,
            },
          ],
        },
      },
      stroke: {
        curve: 'smooth', // Smooth line
        width: 2, // Line thickness
        colors: ['#CA202650'], // Line color
      },
      tooltip: { enabled: false }, // Disable tooltips globally
      dataLabels: { enabled: false }, // Hide data labels
    },
    series: [
      {
        name: 'series-1',
        data: [1, 4, 4, 5, 6, 7, 4],
      },
    ],
  });

  React.useEffect(() => {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const labelColor = isDark ? '#BFBFBF' : '#5D5D5D';

    setState((prevState) => ({
      ...prevState,
      options: {
        ...prevState.options,
        xaxis: {
          ...prevState.options.xaxis,
          labels: { style: { colors: labelColor } },
        },
        yaxis: {
          ...prevState.options.yaxis,
          labels: { style: { colors: labelColor } },
        },
      },
    }));
  }, []);

  return (
    <div className='mixed-chart w-full'>
      <Chart options={state.options} series={state.series} type='area' height='150' width='100%' />
    </div>
  );
}
