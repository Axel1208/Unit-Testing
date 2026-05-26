const TaskManager = require("../src/taskManager");

describe("TaskManager", () => {

   let manager;

   beforeEach(() => {
      manager = new TaskManager();
   });

   test("una tarea nueva inicia completed false", () => {

      const task = manager.addTask("Aprender Jest");

      expect(task.completed).toBe(false);
   });

   test("addTask aumenta total de tareas", () => {

      manager.addTask("Node");

      expect(manager.getAll().length).toBe(1);
   });

   test("completeTask cambia completed a true", () => {

      const task = manager.addTask("Estudiar");

      manager.completeTask(task.id);

      expect(task.completed).toBe(true);
   });

   test("removeTask elimina tarea", () => {

      const task = manager.addTask("Node");

      manager.removeTask(task.id);

      expect(manager.getAll().length).toBe(0);
   });

   test("getPending solo devuelve pendientes", () => {

      const t1 = manager.addTask("A");
      const t2 = manager.addTask("B");

      manager.completeTask(t1.id);

      const pending = manager.getPending();

      expect(pending.length).toBe(1);
      expect(pending[0].id).toBe(t2.id);
   });

   test("getCompleted solo devuelve completadas", () => {

      const t1 = manager.addTask("A");

      manager.addTask("B");

      manager.completeTask(t1.id);

      const completed = manager.getCompleted();

      expect(completed.length).toBe(1);

      expect(completed[0].id).toBe(t1.id);
   });

   test("completeTask con id inválido lanza error", () => {

      expect(() => manager.completeTask(999))
         .toThrow(Error);
   });

   test("removeTask con id inválido lanza error", () => {

      expect(() => manager.removeTask(999))
         .toThrow(Error);
   });

   test("addTask con title vacío lanza error", () => {

      expect(() => manager.addTask(""))
         .toThrow(Error);
   });

});