import React from 'react'

function page() {
  return (
    <div>
    <header>
        <h1>Edupoly</h1>
        <p>Learn, teach, and grow — accessible online courses for students and professionals.</p>
    </header>

    <main>
        <section>
            <h2>About Edupoly</h2>
            <p>
                Edupoly is an online learning platform that combines expert-led courses, hands-on projects,
                and mentor guidance to help learners build practical skills for the modern workforce.
            </p>
        </section>

        <section>
            <h3>Key Features</h3>
            <ul>
                <li>Curated courses in technology, design, and business</li>
                <li>Project-based learning with real-world assignments</li>
                <li>Mentor support and active community forums</li>
                <li>Certificates and career resources</li>
            </ul>
        </section>

        <section>
            <h3>Who it's for</h3>
            <p>Students, career changers, and professionals looking to upskill or reskill.</p>
        </section>

        <section>
            <h3>Get Started</h3>
            <p>Sign up to explore courses and begin your learning journey today.</p>
            <a href="/signup">Create an account</a>
        </section>
    </main>

    <footer>
        <p>&copy; {new Date().getFullYear()} Edupoly — Learn. Build. Succeed.</p>
    </footer>

    </div>
  )
}

export default page
