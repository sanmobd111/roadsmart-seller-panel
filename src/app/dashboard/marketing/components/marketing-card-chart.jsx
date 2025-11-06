'use client';
import React from 'react';
import Chart from 'react-apexcharts';

export function MarketingCardChart() {
  const [state, setState] = React.useState({
    options: {
      chart: {
        id: 'area-datetime',
        type: 'area', // Keep as area chart
        toolbar: { show: false }, // Hide toolbar
        animations: { enabled: true },
      },
      xaxis: {
        categories: ['12:00Am', '3:00Am', '4:00Am', '5:00Am', '6:00Am', '7:00Am', '8:00Am'],
        axisBorder: { show: false }, // Show x-axis line
        axisTicks: { show: false }, // Hide ticks
        tooltip: { enabled: false }, // Disable tooltips (red box)
        labels: {
          show: false,
          style: { colors: '#333' }, // Customize label color
        },
      },
      yaxis: {
        show: false, // <-- This hides entire y-axis including labels, ticks, and line
        labels: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
      },
      markers: {
        size: 0, // Hide data point markers (red dots)
        hover: { size: 0 }, // Ensure no markers appear on hover
      },
      legend: { show: true }, // Hide legend
      grid: { show: false }, // Hide grid lines (blue boxes)
      fill: {
        type: 'gradient', // Optional: Gradient fill (adjust as needed)
        gradient: {
          shadeIntensity: 0,
          opacityFrom: 0.4,
          opacityTo: 0,
          colorStops: [
            {
              offset: 0,
              color: '#FFCCCE',
              opacity: 1,
            },
            {
              offset: 100,
              color: '#FFFFFF',
              opacity: 1,
            },
          ],
        },
      },
      stroke: {
        curve: 'smooth', // Smooth line
        width: 2, // Line thickness
        colors: ['#CA2026'], // Line color
      },
      tooltip: { enabled: false }, // Disable tooltips globally
      dataLabels: { enabled: false }, // Hide data labels
    },
    series: [
      {
        name: 'series-1',
        data: [2, 6, 1, 8, 4],
      },
    ],
  });

  React.useEffect(() => {
    const root = document.documentElement;
    const isDark = root.classList.contains('dark');

    const labelColor = isDark ? '#BFBFBF' : '#5D5D5D';
    const gradientColorStopsStart = isDark ? '#8B4A4B' : '#FFCCCE';
    const gradientColorStopsEnd = isDark ? '#101828' : '#FFFFFF';

    setState((prevState) => ({
      ...prevState,
      options: {
        ...prevState.options,
        xaxis: {
          ...prevState.options.xaxis,
          labels: {
            ...prevState.options.xaxis.labels,
            style: { colors: labelColor },
          },
        },
        yaxis: {
          ...prevState.options.yaxis,
          labels: {
            ...prevState.options.yaxis.labels,
            style: { colors: labelColor },
          },
        },
        fill: {
          ...prevState.options.fill,
          gradient: {
            ...prevState.options.fill?.gradient,
            colorStops: [
              {
                offset: 0,
                color: gradientColorStopsStart,
                opacity: 1,
              },
              {
                offset: 100,
                color: gradientColorStopsEnd,
                opacity: 1,
              },
            ],
          },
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
