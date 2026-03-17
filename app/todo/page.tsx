import TodoApp from "./TodoApp";

export default function TodoPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-black text-center text-gray-800">Homework Task 1</h1>
        <p className="text-center text-gray-500 mb-8">SYS-105: CRUD Operations</p>
        <TodoApp />
      </div>
    </div>
  );
}