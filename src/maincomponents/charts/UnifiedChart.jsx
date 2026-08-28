import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../components/ui/chart';
import {
  Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, Sector,
  BarChart, Bar
} from 'recharts';
import ChartSkeleton from '../Skeletons/ChartSkeleton';

export const UnifiedChart = ({
  data, type = 'curve', config = {}, title, isRTL = false, className = '',
  chartHeight = 'aspect-[4/3]', showLegend = false, currentLanguage = 'en', loading = false
}) => {
  if (loading) return <ChartSkeleton type={type} isRTL={isRTL} className={className} />;

  const chartTextColor = 'hsl(var(--foreground) / 0.7)';

  const renderAreaChart = () => {
    const xAxisKey = config?.xAxisKey || 'name';
    const area = config?.areas?.[0] || config?.bars?.[0] || { dataKey: 'value', name: 'Value', color: '#10b981' };
    const gradientId = `color-${area.dataKey}-${area.color?.replace('#', '')}`;

    return (
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={area.color} stopOpacity={0.8} />
              <stop offset="95%" stopColor={area.color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            className="stroke-gray-200 dark:stroke-gray-700/50"
          />
          <XAxis
            dataKey={xAxisKey}
            tick={{ fontSize: 12, fill: chartTextColor }}
            stroke={chartTextColor}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: chartTextColor }}
            stroke={chartTextColor}
            axisLine={false}
            tickLine={false}
          />
          <ChartTooltip
            cursor={{ stroke: area.color, strokeWidth: 1, strokeDasharray: '3 3' }}
            content={
              <ChartTooltipContent
                className="bg-background/95 backdrop-blur-sm border border-border shadow-lg"
                labelClassName="font-bold text-foreground"
              />
            }
          />
          <Area
            type="monotone"
            dataKey={area.dataKey}
            stroke={area.color}
            strokeWidth={2}
            fillOpacity={1}
            fill={`url(#${gradientId})`}
            name={area.name}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  };

  const renderBarChart = () => {
    const xAxisKey = config?.xAxisKey || 'name';
    const bar = config?.bars?.[0] || config?.areas?.[0] || { dataKey: 'value', name: 'Value', color: '#10b981' };
    const gradientId = `bar-gradient-${bar.dataKey}-${bar.color?.replace('#', '')}`;

    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={bar.color} stopOpacity={1} />
              <stop offset="100%" stopColor={bar.color} stopOpacity={0.6} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            className="stroke-gray-200 dark:stroke-gray-700/50"
            vertical={false}
          />
          <XAxis
            dataKey={xAxisKey}
            tick={{ fontSize: 12, fill: chartTextColor }}
            stroke={chartTextColor}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: chartTextColor }}
            stroke={chartTextColor}
            axisLine={false}
            tickLine={false}
          />
          <ChartTooltip
            cursor={{ fill: 'hsl(var(--muted) / 0.3)', radius: 4 }}
            content={
              <ChartTooltipContent
                className="bg-background/95 backdrop-blur-sm border border-border shadow-lg"
                labelClassName="font-bold text-foreground"
              />
            }
          />
          <Bar
            dataKey={bar.dataKey}
            name={bar.name}
            fill={`url(#${gradientId})`}
            radius={[6, 6, 0, 0]}
            maxBarSize={60}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  };

  const renderDonutChart = () => {
    const colors = config?.colors || ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899'];
    const totalValue = data.reduce((sum, entry) => sum + (entry.value || 0), 0);

    const ActiveShape = (props) => {
      const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload } = props;
      return (
        <g>
          <text x={cx} y={cy} dy={-8} textAnchor="middle" className="fill-foreground text-3xl font-bold">
            {payload.value}
          </text>
          <text x={cx} y={cy} dy={12} textAnchor="middle" className="fill-muted-foreground text-sm">
            {payload.name}
          </text>
          <Sector
            cx={cx} cy={cy}
            innerRadius={innerRadius}
            outerRadius={outerRadius + 6}
            startAngle={startAngle}
            endAngle={endAngle}
            fill={fill}
            cornerRadius={6}
          />
        </g>
      );
    };

    const [activeIndex, setActiveIndex] = useState(null);

    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={95}
            dataKey="value"
            paddingAngle={4}
            cornerRadius={8}
            activeIndex={activeIndex}
            activeShape={ActiveShape}
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
                className="stroke-background/50 stroke-2 transition-all duration-200"
              />
            ))}
          </Pie>

          {activeIndex === null && (
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
              <tspan
                x="50%"
                dy="-0.5em"
                style={{ fontSize: '1.75rem', fontWeight: 700, fill: 'hsl(var(--foreground))' }}
              >
                {totalValue}
              </tspan>
              <tspan
                x="50%"
                dy="1.6em"
                style={{ fontSize: '0.85rem', fill: 'hsl(var(--muted-foreground))' }}
              >
                {currentLanguage === 'ar' ? 'الإجمالي' : 'Total'}
              </tspan>
            </text>
          )}

          {showLegend && (
            <Legend
              wrapperStyle={{ color: chartTextColor, fontSize: '0.875rem', paddingTop: '1rem' }}
              formatter={(value) => <span style={{ color: chartTextColor }}>{value}</span>}
            />
          )}

          <ChartTooltip
            content={
              <ChartTooltipContent
                className="bg-background/95 backdrop-blur-sm border border-border shadow-lg"
              />
            }
          />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  const renderChart = () => {
    if (!data || data.length === 0) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto">
              <span className="text-muted-foreground text-2xl">📊</span>
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              {currentLanguage === 'ar' ? 'لا توجد بيانات للرسم البياني' : 'No chart data available'}
            </p>
          </div>
        </div>
      );
    }

    switch (type) {
      case 'curve': return renderAreaChart();
      case 'donut': return renderDonutChart();
      case 'bar': return renderBarChart();
      case 'pie': return renderDonutChart();
      default: return renderAreaChart();
    }
  };

  return (
    <Card className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className={`text-lg font-bold text-card-foreground ${isRTL ? 'text-right' : 'text-left'}`}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ChartContainer config={{}} className={chartHeight}>
          {renderChart()}
        </ChartContainer>
      </CardContent>
    </Card>
  );
};