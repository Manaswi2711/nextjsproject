import React from 'react'

function contactus() {
  return (
    <div>
      <section className="bg-white p-6 rounded-xl shadow">
  <h3 className="text-2xl font-semibold mb-4 text-center">Contact Us</h3>

  <p className="text-gray-600 text-center mb-6">
    Have questions or need help? Reach out to us — we’d love to hear from you.
  </p>

  <form className="max-w-xl mx-auto space-y-4">
    <div>
      <label className="block text-sm font-medium mb-1">Name</label>
      <input
        type="text"
        placeholder="Enter your name"
        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div>
      <label className="block text-sm font-medium mb-1">Email</label>
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div>
      <label className="block text-sm font-medium mb-1">Message</label>
      <textarea
       
        placeholder="Write your message"
        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      ></textarea>
    </div>

    <div className="text-center">
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Send Message
      </button>
    </div>
  </form>

  {/* Extra Contact Info */}
  <div className="mt-8 text-center text-gray-600 space-y-2">
    <p>📧 Email: support@edupoly.com</p>
    <p>📞 Phone: +91 98765 43210</p>
    <p>📍 Location: Hyderabad, India</p>
  </div>
</section>


    </div>
  )
}

export default contactus
