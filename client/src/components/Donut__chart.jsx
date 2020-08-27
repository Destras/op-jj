import React from 'react'
import '../assets/components/Donut__chart.scss'

const DonutChart = (props) => {
    const { value } = props
    const valor = 100 - value
    const size = 90
    const strokewidth = 13
    const valuelabel = ''


    const halfsize = (size * 0.5);
    const radius = halfsize - (strokewidth * 0.5);
    const circumference = 2 * Math.PI * radius;
    const strokeval = ((value * circumference) / 100);
    const dashval = (strokeval + ' ' + circumference);

    const trackstyle = { strokeWidth: strokewidth };
    const indicatorstyle = { strokeWidth: strokewidth, strokeDasharray: dashval }
    const rotateval = 'rotate(-90 ' + halfsize + ',' + halfsize + ')';

    return (
        <svg width={size} height={size} className="donutchart">
            <circle r={radius} cx={halfsize} cy={halfsize} transform={rotateval} style={trackstyle} className="donutchart-track" />
            <circle r={radius} cx={halfsize} cy={halfsize} transform={rotateval} style={indicatorstyle} className="donutchart-indicator" />
            <text className="donutchart-text" x={halfsize} y={halfsize + 5} style={{ textAnchor: 'middle' }} >
                <tspan className="donutchart-text-val">{valor}</tspan>
                <tspan className="donutchart-text-percent">%</tspan>
            </text>
        </svg>
    );
}
export default DonutChart;

    //https://codepen.io/zeroskillz/pen/mPmENy link del original, que dios lo bendiga// propTypes: {

    //   value: React.PropTypes.number,        // value the chart should show
    //   valuelabel: React.PropTypes.string,   // label for the chart
    //   size: React.PropTypes.number,         // diameter of chart
    //   strokewidth: React.PropTypes.number   // width of chart line
    // },