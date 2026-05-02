import Courses from "@/components/Courses";

export default function Home() {
  return (
    <div>
      <section className="text-center p-10">
        <h1 className="text-4xl font-bold text-blue-600">
          LearnStacker 📚
        </h1>
        <p className="text-gray-600 mt-2">
          Start your journey from beginner to advanced developer.
        </p>
      </section>

      <Courses />
    </div>
  );
}