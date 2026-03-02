import clsx from "clsx"
import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Link as LinkScroll } from "react-scroll"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { pathname } = useLocation();

  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 32)
    }
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, []);

  const NavLink = ({ title, to, isScroll }) => {
    // If it's a scroll link but we're not on the home page, redirect to home page with that hash
    if (isScroll && !isHomePage) {
      return (
        <Link
          onClick={() => setIsOpen(false)}
          to={`/#${to || title}`}
          className="base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 max-lg:h5"
        >
          {title}
        </Link>
      )
    }

    return isScroll ? (
      <LinkScroll
        onClick={() => setIsOpen(false)}
        to={to || title}
        offset={-100}
        spy
        smooth
        activeClass="nav-active"
        className="base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 max-lg:h5"
      >
        {title}
      </LinkScroll>
    ) : (
      <Link
        onClick={() => setIsOpen(false)}
        to={to}
        className={clsx(
          "base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 max-lg:h5",
          pathname === to && "text-p1",
        )}
      >
        {title}
      </Link>
    )
  }


  return (
    <header
      className={clsx("fixed top-0 left-0 z-50 w-full py-10 transition-all duration-500 max-lg:py-4 ", hasScrolled && "py-2 bg-black-100 backdrop:blur-[80px]")}

    >
      <div className="container flex h-14 items-center max-lg:px-5">
        <Link to="/" className="lg:hidden flex-1 cursor-pointer z-2">
          <img src="/images/logo.svg" width={150} height={72} alt="logo" style={{ width: 150, height: "auto" }} />
        </Link>

        <div
          className={clsx(
            "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-s2 max-lg:opacity-0",
            isOpen ? "max-lg:opacity-100" : "max-lg:pointer-events-none",
          )}
        >
          <div className="max-lg:relative max-lg:flex max-lg:flex-col max-lg:min-h-screen max-lg:p-6 max-lg:overflow-hidden sidebar-before max-md:px-4">
            <nav className="max-lg:relative max-lg:z-2 max-lg:my-auto">
              <ul className="flex max-lg:block">
                <li className="nav-li">
                  <NavLink title="about" to="/about" />
                  <div className="dot" />
                  <NavLink title="features" to="/features" />
                  <div className="dot" />
                  <NavLink title="pricing" to="/pricing" />
                  <div className="dot" />
                  <NavLink title="security" to="/security" />
                </li>

                <li className="nav-logo">
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className={clsx(
                      "max-lg:hidden transition-transform duration-500 cursor-pointer",
                    )}
                  >
                    <img
                      src="/images/logo.svg"
                      width={210}
                      height={72}
                      alt="logo"
                      style={{ width: 210, height: "auto" }}
                    />
                  </Link>
                </li>

                <li className="nav-li">
                  <NavLink title="solutions" to="/solutions" />
                  <div className="dot" />
                  <NavLink title="resources" to="/resources" />
                  <div className="dot" />
                  <NavLink title="dashboard" to="/dashboard" />
                  <div className="dot" />
                  <NavLink title="contact" to="/contact" />
                </li>
              </ul>
            </nav>

            <div className="lg:hidden block absolute top-1/2 left-0 w-[960px] h-[380px] translate-x-[-290px] -translate-y-1/2 rotate-90">
              <img
                src="/images/bg-outlines.svg"
                width={960}
                height={380}
                alt="outline"
                className="relative z-2"
              />
              <img
                src="/images/bg-outlines-fill.png"
                width={960}
                height={380}
                alt="outline"
                className="absolute inset-0 mix-blend-soft-light opacity-5"
              />
            </div>
          </div>
        </div>

        <button
          className="lg:hidden z-2 size-10 border-2 border-s4/25 rounded-full flex justify-center items-center"
          onClick={() => setIsOpen((prevState) => !prevState)}
        >
          <img
            src={`/images/${isOpen ? "close" : "magic"}.svg`}
            alt="magic"
            className="size-1/2 object-contain"
          />
        </button>
      </div>
    </header>
  )
}

export default Header
