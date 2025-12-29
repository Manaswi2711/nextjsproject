import React from "react";

function page() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      
     
      <header className="bg-blue-600 text-white py-8 shadow">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-2">Edupoly</h1>
          <p className="text-lg opacity-90">
            Learn, teach, and grow — accessible online courses for students and professionals.
          </p>
        </div>
      </header>

     
      <main className="flex-1 max-w-6xl mx-auto px-4 py-10 space-y-10">

      
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-3">About Edupoly</h2>
          <p className="text-gray-600 leading-relaxed">
            Edupoly is an online learning platform that combines expert-led courses,
            hands-on projects, and mentor guidance to help learners build practical
            skills for the modern workforce.
          </p>
        </section>

        
        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-4">Key Features</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Curated courses in technology, design, and business</li>
            <li>Project-based learning with real-world assignments</li>
            <li>Mentor support and active community forums</li>
            <li>Certificates and career resources</li>
          </ul>
        </section>

    
        <section className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold mb-3">Who it's for</h3>
          <p className="text-gray-600">
            Students, career changers, and professionals looking to upskill or reskill.
          </p>
        </section>

      
        <section className="bg-blue-50 p-6 rounded-xl shadow text-center">
          <h3 className="text-xl font-semibold mb-3 ">Get Started</h3>
          <p className="text-gray-600 mb-4">
            Sign up to explore courses and begin your learning journey today.
          </p>
      
        </section>

      </main>

      <footer className="bg-gray-900 text-gray-300 py-4 text-center">
        <p>
          &copy; {new Date().getFullYear()} Edupoly — Learn. Build. Succeed.
        </p>
      </footer>
    </div>
  );
}

export default page;
