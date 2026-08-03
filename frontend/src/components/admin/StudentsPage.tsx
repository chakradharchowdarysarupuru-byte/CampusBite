import { useEffect, useState } from "react";

type Student = {
  name: string;
  totalOrders: number;
  totalSpent: number;
  lastOrder: string;
};

function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Temporary Demo Data
    setStudents([
      {
        name: "Sai Kurangi",
        totalOrders: 15,
        totalSpent: 1450,
        lastOrder: "Burger",
      },
      {
        name: "Pankaj",
        totalOrders: 9,
        totalSpent: 890,
        lastOrder: "Pizza",
      },
      {
        name: "Athidhi",
        totalOrders: 12,
        totalSpent: 1230,
        lastOrder: "French Fries",
      },
    ]);
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <div className="mb-8 flex items-center justify-between">

        <h1 className="text-3xl font-bold text-slate-800">
          Students
        </h1>

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border p-3"
        />

      </div>

      <div className="grid gap-5">

        {filteredStudents.map((student) => (
          <div
            key={student.name}
            className="rounded-2xl bg-white p-6 shadow"
          >

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-xl font-bold">
                  {student.name}
                </h2>

                <p className="mt-2 text-slate-500">
                  Last Order : {student.lastOrder}
                </p>

              </div>

              <div className="text-right">

                <p>
                  Orders :
                  <span className="ml-2 font-bold">
                    {student.totalOrders}
                  </span>
                </p>

                <p className="mt-2">
                  Spent :
                  <span className="ml-2 font-bold text-emerald-600">
                    ₹{student.totalSpent}
                  </span>
                </p>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default StudentsPage;