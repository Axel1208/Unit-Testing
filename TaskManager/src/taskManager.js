class TaskManager {

   constructor() {
      this.tasks = [];
   }

   addTask(title) {

      if (!title) {
         throw new Error("El título es obligatorio");
      }

      const task = {
         id: Date.now(),
         title,
         completed: false,
         createdAt: new Date()
      };

      this.tasks.push(task);

      return task;
   }

   completeTask(id) {

      const task = this.tasks.find(t => t.id === id);

      if (!task) {
         throw new Error("Tarea no encontrada");
      }

      task.completed = true;

      return task;
   }

   removeTask(id) {

      const task = this.tasks.find(t => t.id === id);

      if (!task) {
         throw new Error("Tarea no encontrada");
      }

      this.tasks = this.tasks.filter(t => t.id !== id);
   }

   getPending() {
      return this.tasks.filter(t => !t.completed);
   }

   getCompleted() {
      return this.tasks.filter(t => t.completed);
   }

   getAll() {
      return this.tasks;
   }

}

module.exports = TaskManager;