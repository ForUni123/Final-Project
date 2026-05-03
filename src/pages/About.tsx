import { Card } from '../components/ui/Card';

export const About = () => {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-950">About Project</h1>
        <p className="mt-2 text-zinc-500">Academic documentation for university presentation and defense.</p>
      </div>

      <Card className="p-5">
        <h2 className="text-lg font-bold text-zinc-950">Problem Statement</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          Students and professionals often collect many tasks but struggle to decide which task should be done first.
          Manual planning can ignore urgency, duration, or overdue work, which leads to missed deadlines and inefficient use of time.
        </p>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-lg font-bold text-zinc-950">Project Goal</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Build a working web prototype that combines CRUD task management, Firebase authentication, Firestore persistence,
            and an explainable priority-based scheduling algorithm.
          </p>
        </Card>
        <Card className="p-5">
          <h2 className="text-lg font-bold text-zinc-950">Technologies Used</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            React, TypeScript, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vite, and Vitest.
          </p>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="text-lg font-bold text-zinc-950">System Features</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {[
            'Secure register, login, logout, and protected dashboard routes',
            'User-specific task storage in users/{userId}/tasks/{taskId}',
            'Task creation, editing, deletion, status updates, filters, and sorting',
            'Smart priority list based on deadline urgency, priority, duration, and status',
            'Today plan generator using greedy selection and available time limits',
            'Evaluation page with complexity analysis and performance test demo'
          ].map((feature) => (
            <div key={feature} className="rounded-md bg-zinc-100 p-3 text-sm text-zinc-700">
              {feature}
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="text-lg font-bold text-zinc-950">Future Improvements</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          Future versions could add calendar export, richer analytics, custom scoring weights, offline support, recurring tasks,
          and more advanced optimization methods. These are intentionally outside the prototype scope to keep the final project focused.
        </p>
      </Card>
    </div>
  );
};
