export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">


        <h1 className="text-3xl font-bold text-center text-blue-900 mb-3">
          إنشاء حساب جديد
        </h1>


        <p className="text-center text-gray-500 mb-8">
          انضم إلى أكاديمية مستر محمد يوسف التعليمية
        </p>



        <form className="space-y-5">


          <div>
            <label className="block text-right mb-2 text-gray-700">
              الاسم بالكامل
            </label>

            <input
              type="text"
              placeholder="اكتب اسمك"
              className="w-full border rounded-xl p-3 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>



          <div>
            <label className="block text-right mb-2 text-gray-700">
              البريد الإلكتروني
            </label>

            <input
              type="email"
              placeholder="example@email.com"
              className="w-full border rounded-xl p-3 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>



          <div>
            <label className="block text-right mb-2 text-gray-700">
              كلمة المرور
            </label>

            <input
              type="password"
              placeholder="********"
              className="w-full border rounded-xl p-3 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>



          <div>
            <label className="block text-right mb-2 text-gray-700">
              الصف الدراسي
            </label>

            <select className="w-full border rounded-xl p-3 text-right">
              <option>الصف الأول الإعدادي</option>
              <option>الصف الثاني الإعدادي</option>
              <option>الصف الثالث الإعدادي</option>
            </select>

          </div>



          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-xl font-bold hover:bg-blue-800 transition"
          >
            إنشاء الحساب
          </button>



        </form>


      </div>


    </main>
  );
}