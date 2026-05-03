import { useState } from 'react';
import { runSchedulingPerformanceTest, PerformanceResult } from '../utils/performanceTest';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Evaluation = () => {
  const [results, setResults] = useState<PerformanceResult[]>([]);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-950">Evaluation and Testing Results</h1>
        <p className="mt-2 text-zinc-500">Algorithm explanation, complexity analysis, example cases, and runtime measurement.</p>
      </div>

      <Card className="p-5">
        <h2 className="text-lg font-bold text-zinc-950">Algorithm Summary</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          The scheduler assigns every active task a numeric score. Higher scores represent tasks that are more important,
          more urgent, shorter to complete, or already in progress. Completed tasks are excluded from active scheduling.
          The daily plan then uses greedy selection: sorted tasks are checked from highest score to lowest score and added
          only when their duration fits the remaining available time.
        </p>
      </Card>

      <div className="grid gap-5 md:grid-cols-3">
        <Card className="p-5">
          <h3 className="font-bold text-zinc-950">Score Calculation</h3>
          <p className="mt-2 text-sm text-zinc-600">O(n), because each task is visited once to calculate its score.</p>
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-zinc-950">Sorting</h3>
          <p className="mt-2 text-sm text-zinc-600">O(n log n), because the active tasks are sorted by score.</p>
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-zinc-950">Daily Plan</h3>
          <p className="mt-2 text-sm text-zinc-600">O(n log n), dominated by sorting before greedy selection.</p>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="text-lg font-bold text-zinc-950">Example Test Cases</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-zinc-100 text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-4 py-3">Case</th>
                <th className="px-4 py-3">Input</th>
                <th className="px-4 py-3">Expected Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              <tr>
                <td className="px-4 py-3 font-medium">Priority comparison</td>
                <td className="px-4 py-3">High vs low priority, same deadline</td>
                <td className="px-4 py-3">High priority receives a higher score</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Overdue urgency</td>
                <td className="px-4 py-3">Deadline before today</td>
                <td className="px-4 py-3">Task receives +50 deadline urgency</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium">Available time limit</td>
                <td className="px-4 py-3">240 minutes available</td>
                <td className="px-4 py-3">Selected duration never exceeds 240 minutes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-950">Performance Test Demo</h2>
            <p className="mt-1 text-sm text-zinc-500">Generates sample task arrays and measures scheduling time with performance.now().</p>
          </div>
          <Button onClick={() => setResults(runSchedulingPerformanceTest())}>Run Performance Test</Button>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-zinc-100 text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-4 py-3">Number of Tasks</th>
                <th className="px-4 py-3">Scheduling Time</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {results.length === 0 ? (
                <tr>
                  <td className="px-4 py-4 text-zinc-500" colSpan={3}>
                    Run the test to display results.
                  </td>
                </tr>
              ) : (
                results.map((result) => (
                  <tr key={result.numberOfTasks}>
                    <td className="px-4 py-3 font-medium">{result.numberOfTasks}</td>
                    <td className="px-4 py-3">{result.schedulingTime}ms</td>
                    <td className="px-4 py-3">{result.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
