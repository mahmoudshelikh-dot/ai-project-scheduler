export type Task = {
  id: string;
  name: string;
  start: string;
  end: string;
  progress: number;
  dependency?: string;
};

export const demoTasks: Task[] = [
  {
    id: "1",
    name: "Site Survey",
    start: "2025-01-01",
    end: "2025-01-03",
    progress: 100
  },
  {
    id: "2",
    name: "Excavation Works",
    start: "2025-01-04",
    end: "2025-01-10",
    progress: 60,
    dependency: "1"
  },
  {
    id: "3",
    name: "Duct & Pipe Installation",
    start: "2025-01-11",
    end: "2025-01-18",
    progress: 20,
    dependency: "2"
  },
  {
    id: "4",
    name: "Cable Pulling",
    start: "2025-01-19",
    end: "2025-01-25",
    progress: 0,
    dependency: "3"
  }
];
