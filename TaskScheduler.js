class TaskScheduler {
  constructor() {
    this.tasks = [];
    this.priorityMap = { High: 3, Medium: 2, Low: 1 };
  }

  /**
   * Adds a task with validation.
   * Time Complexity: O(1)
   */
  addTask(name, start, end, priority) {
    try {
      if (!name || typeof start !== 'number' || typeof end !== 'number') {
        throw new Error("Invalid input: Name must be a string, times must be numbers.");
      }
      if (start >= end) {
        throw new Error(`Invalid times for '${name}': Start must be before end.`);
      }
      if (!this.priorityMap[priority]) {
        throw new Error(`Invalid priority '${priority}'. Use High, Medium, or Low.`);
      }

      this.tasks.push({ name, start, end, priority });
    } catch (error) {
      console.error(`Task Error: ${error.message}`);
    }
  }

  /**
   * Sorts tasks by start time.
   * Time Complexity: O(n log n)
   * Space Complexity: O(n) or O(log n) depending on the sort implementation
   */
  sortTasksByStartTime() {
    if (this.tasks.length <= 1) return this.tasks;
    return this.tasks.sort((a, b) => a.start - b.start);
  }

  /**
   * Groups tasks by priority using a Hash Map (Object).
   * Time Complexity: O(n)
   * Space Complexity: O(n)
   */
  groupTasksByPriority() {
    const groups = { High: [], Medium: [], Low: [] };
    
    for (const task of this.tasks) {
      groups[task.priority].push(task);
    }
    return groups;
  }

  /**
   * Detects all overlapping task pairs.
   * Time Complexity: O(n log n) for the sort + O(n) for the single pass = O(n log n) total.
   */
  getOverlappingTasks() {
    const overlaps = [];
    const sorted = [...this.tasks].sort((a, b) => a.start - b.start);

    for (let i = 0; i < sorted.length - 1; i++) {
      let current = sorted[i];
      let next = sorted[i + 1];

      if (next.start < current.end) {
        overlaps.push({ task1: current.name, task2: next.name });
      }
    }
    return overlaps;
  }

  /**
   * Estimates memory usage.
   */
  estimateMemory() {
    const bytesPerTask = 150;
    const totalBytes = this.tasks.length * bytesPerTask;
    console.log(`Memory Estimate: ~${(totalBytes / 1024).toFixed(2)} KB for ${this.tasks.length} tasks.`);
  }
}


// ######################## Tests ################################

const scheduler = new TaskScheduler();

// Adding Tasks
scheduler.addTask("Review Code", 9, 11, "High");
scheduler.addTask("Team Sync", 10, 12, "Medium"); // Overlaps with Review
scheduler.addTask("Lunch", 12, 13, "Low");
scheduler.addTask("Testing", 14, 16, "High");
scheduler.addTask("Bug Fix", 15, 17, "Medium"); // Overlaps with Testing

// Sorting Test
console.log("--- Sorted Tasks ---");
console.table(scheduler.sortTasksByStartTime());

// Grouping Test
console.log("\n--- Grouped by Priority ---");
console.log(scheduler.groupTasksByPriority());

// Overlap Detection
console.log("\n--- Overlaps Detected ---");
const overlaps = scheduler.getOverlappingTasks();
overlaps.forEach(o => console.log(`'${o.task1}' overlaps with '${o.task2}'`));

// Memory Estimation
scheduler.estimateMemory();