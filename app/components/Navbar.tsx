"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);


  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);



  return (

    <nav
      dir="rtl"
      className={`
      fixed
      top-0
      right-0
      z-50
      w-full
      transition-all
      duration-500

      ${
        scrolled
        ?
        "bg-white/90 shadow-xl backdrop-blur-xl"
        :
        "bg-white/10 border-b border-white/20 backdrop-blur-xl"
      }

      `}
    >

      <div
        className="
        mx-auto
        flex
        max-w-7xl
        items-center
        justify-between
        px-6
        py-3
        "
      >


        {/* اللوجو */}

        <Link
          href="/"
          className="flex items-center gap-3"
        >

          <div
            className="
            relative
            h-12
            w-12
            overflow-hidden
            rounded-full
            border-2
            border-yellow-400
            shadow-[0_0_25px_rgba(250,204,21,0.7)]
            "
          >

            <Image
              src="/images/teacher.png"
              alt="مستر محمد يوسف"
              fill
              className="object-cover"
            />

          </div>


          <span
            className={`
            text-xl
            font-black
            transition

            ${
              scrolled
              ?
              "text-blue-950"
              :
              "text-white"
            }

            `}
          >
            أكاديمية مستر محمد يوسف
          </span>


        </Link>





        {/* القائمة الرئيسية */}

        <div
          className="
          hidden
          items-center
          gap-8
          md:flex
          "
        >

          <NavItem
            href="/"
            text="الرئيسية"
            light={scrolled}
          />


          <NavItem
            href="/curriculum"
            text="المناهج"
            light={scrolled}
          />


          <NavItem
            href="/exams"
            text="الاختبارات"
            light={scrolled}
          />


          <NavItem
            href="/about"
            text="عن المدرس"
            light={scrolled}
          />



          <Link
            href="/login"
            className="
            rounded-full
            bg-yellow-400
            px-6
            py-3
            font-black
            text-blue-950
            shadow-lg
            transition
            duration-300
            hover:-translate-y-1
            hover:shadow-yellow-400/50
            "
          >
            دخول الطلاب
          </Link>


        </div>





        {/* زر الموبايل */}

        <button
          onClick={() => setOpen(!open)}
          className={`
          text-3xl
          md:hidden

          ${
            scrolled
            ?
            "text-blue-950"
            :
            "text-white"
          }

          `}
        >
          ☰
        </button>


      </div>





      {/* قائمة الموبايل */}

      {
        open &&

        <div
          className="
          mx-5
          mb-5
          rounded-3xl
          border
          border-white/20
          bg-white/20
          p-6
          text-center
          backdrop-blur-2xl
          md:hidden
          "
        >

          <div
            className="
            flex
            flex-col
            gap-5
            font-bold
            "
          >

            <Link href="/">
              الرئيسية
            </Link>


            <Link href="/curriculum">
              المناهج
            </Link>


            <Link href="/exams">
              الاختبارات
            </Link>


            <Link href="/about">
              عن المدرس
            </Link>


            <Link
              href="/login"
              className="
              rounded-full
              bg-yellow-400
              px-5
              py-3
              text-blue-950
              "
            >
              دخول الطلاب
            </Link>


          </div>


        </div>

      }


    </nav>

  );

}





function NavItem({
  href,
  text,
  light
}:{
  href:string;
  text:string;
  light:boolean;
}) {


  return (

    <Link
      href={href}
      className={`
      font-bold
      transition
      hover:text-yellow-400

      ${
        light
        ?
        "text-blue-950"
        :
        "text-white"
      }

      `}
    >

      {text}

    </Link>

  );

}