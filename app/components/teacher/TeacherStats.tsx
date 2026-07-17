export default function TeacherStats() {
  return (
    <section className="py-20 bg-blue-600">

      <div className="container mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">


          <div>
            <div className="flex justify-center items-center gap-2 mb-2">

              <h3 className="text-4xl font-bold">
                20
              </h3>

              <p className="text-lg">
                سنة خبرة
              </p>

            </div>
          </div>



          <div>
            <div className="flex justify-center items-center gap-2 mb-2">

              <h3 className="text-4xl font-bold">
                +5000
              </h3>

              <p className="text-lg">
                طالب
              </p>

            </div>
          </div>



          <div>
            <div className="flex justify-center items-center gap-2 mb-2">

              <h3 className="text-4xl font-bold">
                +300
              </h3>

              <p className="text-lg">
                درس
              </p>

            </div>
          </div>



          <div>
            <div className="flex justify-center items-center gap-2 mb-2">

              <h3 className="text-4xl font-bold">
                98%
              </h3>

              <p className="text-lg">
                نجاح
              </p>

            </div>
          </div>



        </div>

      </div>

    </section>
  );
}